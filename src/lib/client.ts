import { grpc } from "@improbable-eng/grpc-web";

const API = "http://localhost:8080";

// JWT stored in localStorage, sent via grpc metadata
export function rpc<TReq extends grpc.ProtobufMessage, TRes extends grpc.ProtobufMessage>(
  method: grpc.UnaryMethodDefinition<TReq, TRes>,
  req: TReq,
): Promise<TRes> {
  const token = localStorage.getItem("token");
  const metadata = new grpc.Metadata();
  if (token) {
    metadata.set("authorization", `Bearer ${token}`);
  }

  return new Promise((resolve, reject) => {
    grpc.unary(method, {
      request: req,
      host: API,
      metadata,
      transport: grpc.CrossBrowserHttpTransport({ withCredentials: false }),
      onEnd: (res) => {
        if (res.status === grpc.Code.Unauthenticated) {
          window.dispatchEvent(new Event("auth:expired"));
          reject(new Error("session expired"));
          return;
        }
        if (res.status !== grpc.Code.OK) {
          reject(new Error(res.statusMessage || "request failed"));
          return;
        }
        if (!res.message) {
          reject(new Error("empty response"));
          return;
        }
        resolve(res.message as TRes);
      },
    });
  });
}

/* eslint-disable */
// gRPC-Web service description for ScheduleService

import { grpc } from "@improbable-eng/grpc-web";
import {
  RegisterRequest, RegisterResponse,
  LoginRequest, LoginResponse,
  CreateAppointmentRequest, CreateAppointmentResponse,
  ListAppointmentsRequest, ListAppointmentsResponse,
  GetAppointmentRequest, GetAppointmentResponse,
  UpdateAppointmentRequest, UpdateAppointmentResponse,
  DeleteAppointmentRequest, DeleteAppointmentResponse,
} from "./appointment_pb";

const SERVICE_NAME = "appointment.v1.ScheduleService";

function unaryMethod<TReq extends grpc.ProtobufMessage, TRes extends grpc.ProtobufMessage>(
  name: string,
  ReqClass: { new(): TReq; deserializeBinary(bytes: Uint8Array): TReq },
  ResClass: { new(): TRes; deserializeBinary(bytes: Uint8Array): TRes },
): grpc.UnaryMethodDefinition<TReq, TRes> {
  return {
    methodName: name,
    service: { serviceName: SERVICE_NAME } as grpc.ServiceDefinition,
    requestStream: false,
    responseStream: false,
    requestType: {
      serializeBinary: () => new Uint8Array(),
      toObject: () => ({}),
      deserializeBinary: (bytes: Uint8Array) => ReqClass.deserializeBinary(bytes),
    } as any,
    responseType: {
      serializeBinary: () => new Uint8Array(),
      toObject: () => ({}),
      deserializeBinary: (bytes: Uint8Array) => ResClass.deserializeBinary(bytes),
    } as any,
  };
}

export const ScheduleService = {
  Register: unaryMethod("Register", RegisterRequest, RegisterResponse),
  Login: unaryMethod("Login", LoginRequest, LoginResponse),
  CreateAppointment: unaryMethod("CreateAppointment", CreateAppointmentRequest, CreateAppointmentResponse),
  ListAppointments: unaryMethod("ListAppointments", ListAppointmentsRequest, ListAppointmentsResponse),
  GetAppointment: unaryMethod("GetAppointment", GetAppointmentRequest, GetAppointmentResponse),
  UpdateAppointment: unaryMethod("UpdateAppointment", UpdateAppointmentRequest, UpdateAppointmentResponse),
  DeleteAppointment: unaryMethod("DeleteAppointment", DeleteAppointmentRequest, DeleteAppointmentResponse),
};

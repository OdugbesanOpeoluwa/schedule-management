# schedule-management

react + typescript frontend for the scheduling app. talks to the go backend over grpc-web.

## setup

backend needs to be running first (see `schedule-management-api`).

```bash
npm install
npm run dev
```

opens on `http://localhost:5173`.

## how it works

```
browser (:5173) → go server grpc-web (:8080) → postgres
```

auth goes through REST endpoints (`/auth/login`, `/auth/register`). sets httponly cookies. no jwt in localStorage.

everything else (appointments) goes through grpc-web with cookies attached automatically.

if the access token expires mid-session, the client auto-refreshes via `/auth/refresh` and retries the request.

<!-- ## structure

```
src/
  gen/              protobuf types + service descriptors
  lib/              grpc-web client + rest auth helpers
  hooks/            auth context (userId/name in state, token in cookie)
  components/       login, register, appointment list/form
  App.tsx           root, state-based routing
``` -->

## notes

- no react-router. single view app,
- protobuf classes are hand-written to match the .proto,
- plain css, system fonts

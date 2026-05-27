# BreadMaker

A small Angular web UI for monitoring and controlling a networked bread maker.
The app polls the device for live status (state, temperature, motor/heater
activity, progress) and lets you select a program, schedule a delayed start, and
start/pause/stop/reset a bake.

Built with Angular 16, [Angular Material](https://material.angular.io/) and
[PrimeNG](https://primeng.org/).

## Architecture

- `AppComponent` renders the dashboard and polls the device once per second.
- `StatusService` wraps the device's HTTP API under the `ui/` path:

  | Method            | Request          | Description                       |
  | ----------------- | ---------------- | --------------------------------- |
  | `getStatus()`     | `GET ui/status`  | Current device status (`IStatus`) |
  | `programs()`      | `GET ui/programs`| Available program names           |
  | `setProgram(p)`   | `POST ui/program`| Select the active program         |
  | `start(req)`      | `POST ui/start`  | Start a bake (`StartRequest`)     |
  | `pause()`         | `GET ui/pause`   | Pause the current bake            |
  | `stop()`          | `GET ui/stop`    | Stop the current bake             |
  | `reload()`        | `GET ui/reset`   | Reset the device                  |

The device's numeric `currentState` is mapped to a label in `AppComponent`:
`-1` Idle, `0` Pre-mix, `1` Mix 1, `2` Rest 1, `3` Mix 2, `4` Rest 2, `5` Bake,
`6` Done.

## Development server

The device API is reached through a dev proxy configured in
`proxy.config.json` (target: `http://192.168.0.167`). Update the `target` to
match your device's address, then run:

```
npm start
```

Navigate to `http://localhost:4200/`. The app reloads automatically when you
change a source file.

## Build

```
npm run build
```

Build artifacts are written to the `dist/` directory.

## Running unit tests

```
npm test
```

Tests run via [Karma](https://karma-runner.github.io).

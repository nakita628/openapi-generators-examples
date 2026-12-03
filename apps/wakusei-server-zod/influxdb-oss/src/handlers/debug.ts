import { os } from '@orpc/server'
import * as z from 'zod'

export const getDebugPprofAll = os
  .route({
    method: 'GET',
    path: '/debug/pprof/all',
    tags: ['Debug', 'System information endpoints'],
    summary: 'Retrieve all runtime profiles',
    description:
      'Collects samples and returns reports for the following [Go runtime profiles](https://pkg.go.dev/runtime/pprof):\n\n- **allocs**: All past memory allocations\n- **block**: Stack traces that led to blocking on synchronization primitives\n- **cpu**: (Optional) Program counters sampled from the executing stack.\n  Include by passing the `cpu` query parameter with a [duration](https://docs.influxdata.com/influxdb/latest/reference/glossary/#duration) value.\n  Equivalent to the report from [`GET /debug/pprof/profile?seconds=NUMBER_OF_SECONDS`](#operation/GetDebugPprofProfile).\n- **goroutine**: All current goroutines\n- **heap**: Memory allocations for live objects\n- **mutex**: Holders of contended mutexes\n- **threadcreate**: Stack traces that led to the creation of new OS threads\n',
    successDescription: '[Go runtime profile](https://pkg.go.dev/runtime/pprof) reports.\n',
  })
  .input(
    z.object({
      cpu: z.iso
        .duration()
        .meta({
          externalDocs: {
            description: 'InfluxDB duration',
            url: 'https://docs.influxdata.com/influxdb/latest/reference/glossary/#duration',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDebugPprofAllocs = os
  .route({
    method: 'GET',
    path: '/debug/pprof/allocs',
    tags: ['Debug', 'System information endpoints'],
    summary: 'Retrieve the memory allocations runtime profile',
    description:
      'Returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof) report of\nall past memory allocations.\n**allocs** is the same as the **heap** profile,\nbut changes the default [pprof](https://pkg.go.dev/runtime/pprof)\ndisplay to __-alloc_space__,\nthe total number of bytes allocated since the program began (including garbage-collected bytes).\n',
    successDescription:
      '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\nIf debug is enabled (`?debug=1`), response body contains a human-readable profile.\n',
  })
  .input(
    z.object({
      debug: z.coerce
        .bigint()
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .exactOptional(),
      seconds: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDebugPprofBlock = os
  .route({
    method: 'GET',
    path: '/debug/pprof/block',
    tags: ['Debug', 'System information endpoints'],
    summary: 'Retrieve the block runtime profile',
    description:
      'Collects samples and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of stack traces that led to blocking on synchronization primitives.\n',
    successDescription:
      '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\nIf debug is enabled (`?debug=1`), response body contains a human-readable profile.\n',
  })
  .input(
    z.object({
      debug: z.coerce
        .bigint()
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .exactOptional(),
      seconds: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDebugPprofCmdline = os
  .route({
    method: 'GET',
    path: '/debug/pprof/cmdline',
    tags: ['Debug', 'System information endpoints'],
    summary: 'Retrieve the command line invocation',
    description: 'Returns the command line that invoked InfluxDB.\n',
    successDescription: 'Command line invocation.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDebugPprofGoroutine = os
  .route({
    method: 'GET',
    path: '/debug/pprof/goroutine',
    tags: ['Debug', 'System information endpoints'],
    summary: 'Retrieve the goroutines runtime profile',
    description:
      'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of all current goroutines.\n',
    successDescription:
      '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\nIf debug is enabled (`?debug=1`), response body contains a human-readable profile.\n',
  })
  .input(
    z.object({
      debug: z.coerce
        .bigint()
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .exactOptional(),
      seconds: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDebugPprofHeap = os
  .route({
    method: 'GET',
    path: '/debug/pprof/heap',
    tags: ['Debug', 'System information endpoints'],
    summary: 'Retrieve the heap runtime profile',
    description:
      'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of memory allocations for live objects.\n\nTo run **garbage collection** before sampling,\npass the `gc` query parameter with a value of `1`.\n',
    successDescription:
      '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\nIf debug is enabled (`?debug=1`), response body contains a human-readable profile.\n',
  })
  .input(
    z.object({
      debug: z.coerce
        .bigint()
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .exactOptional(),
      seconds: z.string().exactOptional(),
      gc: z.coerce
        .bigint()
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDebugPprofMutex = os
  .route({
    method: 'GET',
    path: '/debug/pprof/mutex',
    tags: ['Debug', 'System information endpoints'],
    summary: 'Retrieve the mutual exclusion (mutex) runtime profile',
    description:
      'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof) report of\nlock contentions.\nThe profile contains stack traces of holders of contended mutual exclusions (mutexes).\n',
    successDescription:
      '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\nIf debug is enabled (`?debug=1`), response body contains a human-readable profile.\n',
  })
  .input(
    z.object({
      debug: z.coerce
        .bigint()
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .exactOptional(),
      seconds: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDebugPprofProfile = os
  .route({
    method: 'GET',
    path: '/debug/pprof/profile',
    tags: ['Debug', 'System information endpoints'],
    summary: 'Retrieve the CPU runtime profile',
    description:
      'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of program counters on the executing stack.\n',
    successDescription:
      '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\n',
  })
  .input(z.object({ seconds: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDebugPprofThreadcreate = os
  .route({
    method: 'GET',
    path: '/debug/pprof/threadcreate',
    tags: ['Debug', 'System information endpoints'],
    summary: 'Retrieve the threadcreate runtime profile',
    description:
      'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of stack traces that led to the creation of new OS threads.\n',
    successDescription:
      '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\nIf debug is enabled (`?debug=1`), response body contains a human-readable profile.\n',
  })
  .input(
    z.object({
      debug: z.coerce
        .bigint()
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .exactOptional(),
      seconds: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDebugPprofTrace = os
  .route({
    method: 'GET',
    path: '/debug/pprof/trace',
    tags: ['Debug', 'System information endpoints'],
    summary: 'Retrieve the runtime execution trace',
    description:
      'Collects profile data and returns trace execution events for the current program.\n',
    successDescription:
      '[Trace file](https://pkg.go.dev/runtime/trace) compatible\nwith the [Golang `trace` command](https://pkg.go.dev/cmd/trace).\n',
  })
  .input(z.object({ seconds: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

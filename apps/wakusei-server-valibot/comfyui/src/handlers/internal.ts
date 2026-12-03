import { os } from '@orpc/server'
import * as v from 'valibot'

export const getInternalFolderPaths = os
  .route({
    method: 'GET',
    path: '/internal/folder_paths',
    summary: 'Get configured folder paths',
    description:
      'Returns the filesystem paths ComfyUI loads models and assets from, keyed by folder type.',
    successDescription: 'Dictionary of folder type to paths',
  })
  .output(
    v.pipe(
      v.record(v.string(), v.array(v.array(v.string()))),
      v.description('Map of folder type name to list of path entries'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternalLogs = os
  .route({
    method: 'GET',
    path: '/internal/logs',
    summary: 'Get server logs as text',
    description: 'Returns ComfyUI log entries from the in-memory log buffer.',
    successDescription: 'Log text',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternalLogsRaw = os
  .route({
    method: 'GET',
    path: '/internal/logs/raw',
    summary: 'Get raw structured log entries',
    description: 'Returns the raw ComfyUI log buffer plus size metadata.',
    successDescription: 'Structured log data',
  })
  .output(
    v.partial(
      v.object({
        entries: v.array(
          v.partial(
            v.object({
              m: v.pipe(v.string(), v.description('Message')),
              t: v.pipe(v.number(), v.description('Timestamp')),
            }),
          ),
        ),
        size: v.partial(
          v.object({
            cols: v.pipe(v.number(), v.integer()),
            rows: v.pipe(v.number(), v.integer()),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchInternalLogsSubscribe = os
  .route({
    method: 'PATCH',
    path: '/internal/logs/subscribe',
    summary: 'Subscribe or unsubscribe a WebSocket client to log streaming',
    description:
      'Subscribes or unsubscribes the current client from live log streaming over the WebSocket.',
    successDescription: 'Subscription updated',
  })
  .input(
    v.object({
      clientId: v.pipe(v.string(), v.description('WebSocket client ID')),
      enabled: v.pipe(
        v.boolean(),
        v.description('Enable or disable log streaming for this client'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

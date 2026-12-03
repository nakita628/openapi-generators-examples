import { os } from '@orpc/server'
import * as z from 'zod'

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
    z
      .record(z.string(), z.array(z.array(z.string())))
      .meta({ description: 'Map of folder type name to list of path entries' }),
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
    z.object({
      entries: z
        .array(
          z.object({
            m: z.string().meta({ description: 'Message' }).exactOptional(),
            t: z.number().meta({ description: 'Timestamp' }).exactOptional(),
          }),
        )
        .exactOptional(),
      size: z
        .object({ cols: z.int().exactOptional(), rows: z.int().exactOptional() })
        .exactOptional(),
    }),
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
    z.object({
      clientId: z.string().meta({ description: 'WebSocket client ID' }),
      enabled: z.boolean().meta({ description: 'Enable or disable log streaming for this client' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

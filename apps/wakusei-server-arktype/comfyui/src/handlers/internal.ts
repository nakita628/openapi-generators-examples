import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({ '[string]': 'string[][]' }).describe('Map of folder type name to list of path entries'),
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
    type({
      'entries?': type(
        type({
          'm?': type('string').describe('Message'),
          't?': type('number').describe('Timestamp'),
        }),
      ).array(),
      'size?': type({ 'cols?': 'number.integer', 'rows?': 'number.integer' }),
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
    type({
      clientId: type('string').describe('WebSocket client ID'),
      enabled: type('boolean').describe('Enable or disable log streaming for this client'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

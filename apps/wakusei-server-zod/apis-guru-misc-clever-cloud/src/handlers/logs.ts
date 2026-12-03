import { os } from '@orpc/server'
import * as z from 'zod'

export const getLogsDrains = os
  .route({
    method: 'GET',
    path: '/logs/drains',
    tags: ['all', 'logs'],
    description: 'Fetch all the logs drains (ccadmin dedicated route)',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLogsDrainsDrainId = os
  .route({
    method: 'PUT',
    path: '/logs/drains/{drainId}',
    tags: ['all', 'logs'],
    description: 'Fetch all the logs drains (ccadmin dedicated route)',
  })
  .input(z.object({ drainId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsLogsChunkedAppId = os
  .route({
    method: 'GET',
    path: '/logs/logs-chunked/{appId}',
    tags: ['all', 'logs'],
    description: 'Retrieve logs as they come through a chunked, never-ending response',
  })
  .input(z.object({ appId: z.string(), download: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsLogsSocketAppId = os
  .route({
    method: 'GET',
    path: '/logs/logs-socket/{appId}',
    tags: ['all', 'logs'],
    description:
      'Retrieve logs as they come through a websocket connection. To have authorization, you have to send a `{ "message_type": "oauth", "authorization": "oauth authorization string" }` message',
  })
  .input(
    z.object({
      appId: z.string(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      filter: z.string().exactOptional(),
      deployment_id: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsAppId = os
  .route({
    method: 'GET',
    path: '/logs/{appId}',
    tags: ['all', 'logs'],
    description: 'Fetch the logs for a given application',
  })
  .input(
    z.object({
      appId: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      after: z.iso.datetime({ offset: true }).exactOptional(),
      before: z.iso.datetime({ offset: true }).exactOptional(),
      filter: z.string().exactOptional(),
      deployment_id: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsAppIdDrains = os
  .route({
    method: 'GET',
    path: '/logs/{appId}/drains',
    tags: ['all', 'logs'],
    description: 'Fetch the logs drains for a given application',
  })
  .input(z.object({ appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLogsAppIdDrains = os
  .route({
    method: 'POST',
    path: '/logs/{appId}/drains',
    tags: ['all', 'logs'],
    description: 'Add a log drain for a given application',
    successStatus: 201,
  })
  .input(z.object({ appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsAppIdDrainsIdOrUrl = os
  .route({
    method: 'GET',
    path: '/logs/{appId}/drains/:idOrUrl',
    tags: ['all', 'logs'],
    description: 'Fetch the logs drain by id or url for a given application',
  })
  .input(z.object({ appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLogsAppIdDrainsIdOrUrl = os
  .route({
    method: 'DELETE',
    path: '/logs/{appId}/drains/:idOrUrl',
    tags: ['all', 'logs'],
    description: 'Delete the logs drain by id or url for a given application',
    successStatus: 204,
  })
  .input(z.object({ appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsAppIdSse = os
  .route({
    method: 'GET',
    path: '/logs/{appId}/sse',
    tags: ['all', 'logs'],
    description:
      'Retrieve logs as they come through a sse connection. To have authorization, you have to add `authorization=oAuthAuthorizationString` as query param.',
  })
  .input(z.object({ appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'

export const getV3LogsAppId = os
  .route({
    method: 'GET',
    path: '/v3/logs/{appId}',
    tags: ['all', 'logs'],
    description: 'Fetch the logs for a given application',
  })
  .input(type({ appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3LogsAppIdDrains = os
  .route({
    method: 'GET',
    path: '/v3/logs/{appId}/drains',
    tags: ['all', 'logs'],
    description: 'Fetch the logs drains for a given application',
  })
  .input(type({ appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3LogsAppIdDrains = os
  .route({
    method: 'POST',
    path: '/v3/logs/{appId}/drains',
    tags: ['all', 'logs'],
    description: 'Add a log drain for a given application',
    successStatus: 201,
  })
  .input(type({ appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3LogsAppIdDrainsIdOrUrl = os
  .route({
    method: 'GET',
    path: '/v3/logs/{appId}/drains/:idOrUrl',
    tags: ['all', 'logs'],
    description: 'Fetch the logs drain by id or url for a given application',
  })
  .input(type({ appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV3LogsAppIdDrainsIdOrUrl = os
  .route({
    method: 'DELETE',
    path: '/v3/logs/{appId}/drains/:idOrUrl',
    tags: ['all', 'logs'],
    description: 'Delete the logs drain by id or url for a given application',
    successStatus: 204,
  })
  .input(type({ appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3LogsAppIdLogsChunked = os
  .route({
    method: 'GET',
    path: '/v3/logs/{appId}/logs-chunked',
    tags: ['all', 'logs'],
    description: 'Retrieve logs as they come through a chunked, never-ending response',
  })
  .input(type({ appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3LogsAppIdLogsSocket = os
  .route({
    method: 'GET',
    path: '/v3/logs/{appId}/logs-socket',
    tags: ['all', 'logs'],
    description:
      'Retrieve logs as they come through a websocket connection. To have authorization, you have to send a `{ "message_type": "oauth", "authorization": "oauth authorization string" }` message',
  })
  .input(type({ appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

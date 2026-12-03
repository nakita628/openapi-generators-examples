import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .input(v.object({ drainId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsLogsChunkedAppId = os
  .route({
    method: 'GET',
    path: '/logs/logs-chunked/{appId}',
    tags: ['all', 'logs'],
    description: 'Retrieve logs as they come through a chunked, never-ending response',
  })
  .input(
    v.object({
      appId: v.string(),
      download: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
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
    v.object({
      appId: v.string(),
      since: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      filter: v.optional(v.string()),
      deployment_id: v.optional(v.string()),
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
    v.object({
      appId: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      after: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      before: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      filter: v.optional(v.string()),
      deployment_id: v.optional(v.string()),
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
  .input(v.object({ appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLogsAppIdDrains = os
  .route({
    method: 'POST',
    path: '/logs/{appId}/drains',
    tags: ['all', 'logs'],
    description: 'Add a log drain for a given application',
    successStatus: 201,
  })
  .input(v.object({ appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsAppIdDrainsIdOrUrl = os
  .route({
    method: 'GET',
    path: '/logs/{appId}/drains/:idOrUrl',
    tags: ['all', 'logs'],
    description: 'Fetch the logs drain by id or url for a given application',
  })
  .input(v.object({ appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLogsAppIdDrainsIdOrUrl = os
  .route({
    method: 'DELETE',
    path: '/logs/{appId}/drains/:idOrUrl',
    tags: ['all', 'logs'],
    description: 'Delete the logs drain by id or url for a given application',
    successStatus: 204,
  })
  .input(v.object({ appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsAppIdSse = os
  .route({
    method: 'GET',
    path: '/logs/{appId}/sse',
    tags: ['all', 'logs'],
    description:
      'Retrieve logs as they come through a sse connection. To have authorization, you have to add `authorization=oAuthAuthorizationString` as query param.',
  })
  .input(v.object({ appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

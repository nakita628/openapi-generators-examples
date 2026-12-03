import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLogs = os
  .route({
    method: 'GET',
    path: '/logs',
    tags: ['Logs'],
    summary: 'List logs',
    description:
      'List logs matching the provided filters. Logs are paginated by start and end timestamps.\nThere are more logs to fetch if `hasMore` is true in the response. Provide the `nextStartTime`\nand `nextEndTime` timestamps as the `startTime` and `endTime` query parameters to fetch the next page of logs.\n\nYou can query for logs across multiple resources, but all resources must be in the same region and belong to the same owner.\n',
    successDescription: 'A collection of logs with pagination metadata',
  })
  .input(
    type({
      ownerId: type('string'),
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'direction?': type("'forward' | 'backward'"),
      'resource?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'project?': type('string'),
      'environment?': type('string'),
      'region?': type('string'),
      'instance?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'host?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'statusCode?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'method?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'task?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'taskRun?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sandbox?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'build?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'level?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'text?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'path?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    }),
  )
  .output(
    type({
      hasMore: type('boolean').describe('True if there are more logs to fetch'),
      nextStartTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The start time to use in the next query to fetch the next set of logs'),
      nextEndTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The end time to use in the next query to fetch the next set of logs'),
      logs: type(Paths1logs1subscribeGetResponses101ContentApplication1jsonSchema).array(),
    }).describe('A run of a cron job'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsSubscribe = os
  .route({
    method: 'GET',
    path: '/logs/subscribe',
    tags: ['Logs'],
    summary: 'Subscribe to new logs',
    description:
      'Open a websocket connection to subscribe to logs matching the provided filters. Logs are streamed in real-time as they are generated.\n\nYou can query for logs across multiple resources, but all resources must be in the same region and belong to the same owner.\n',
  })
  .input(
    type({
      ownerId: type('string'),
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsValues = os
  .route({
    method: 'GET',
    path: '/logs/values',
    tags: ['Logs'],
    summary: 'List log label values',
    description: 'List all values for a given log label in the logs matching the provided filters.',
    successDescription: 'An array of possible values for a log label',
  })
  .input(
    type({
      ownerId: type('string'),
      label: type("'instance' | 'host' | 'statusCode' | 'method' | 'level' | 'type'"),
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    }),
  )
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsStreamsOwnerOwnerId = os
  .route({
    method: 'GET',
    path: '/logs/streams/owner/{ownerId}',
    tags: ['Logs'],
    summary: 'Retrieve log stream',
    description: 'Returns log stream information for the specified workspace.',
    successDescription: 'Owner log stream setting',
  })
  .input(type({ ownerId: type('string') }))
  .output(
    type({
      'ownerId?': type('string').describe('The ID of the owner.'),
      'endpoint?': type('string').describe('The endpoint to stream logs to.'),
      'preview?':
        Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesPreview,
    }).describe('Owner log stream settings'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLogsStreamsOwnerOwnerId = os
  .route({
    method: 'PUT',
    path: '/logs/streams/owner/{ownerId}',
    tags: ['Logs'],
    summary: 'Update log stream',
    description:
      'Updates log stream information for the specified workspace. All logs for resources owned by this workspace will be sent to this log stream unless overridden by individual resources.',
  })
  .input(
    type({
      ownerId: type('string'),
      'endpoint?': type('string').describe('The endpoint to stream logs to.'),
      'token?': type('string').describe('The optional token to authenticate the log stream.'),
      preview: type("'send' | 'drop'").describe('Whether to send logs or drop them.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLogsStreamsOwnerOwnerId = os
  .route({
    method: 'DELETE',
    path: '/logs/streams/owner/{ownerId}',
    tags: ['Logs'],
    summary: 'Delete log stream',
    description: 'Removes the log stream for the specified workspace.',
    successStatus: 204,
    successDescription: 'Log stream setting deleted',
  })
  .input(type({ ownerId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsStreamsResource = os
  .route({
    method: 'GET',
    path: '/logs/streams/resource',
    tags: ['Logs'],
    summary: 'List log stream overrides',
    description:
      "Lists log stream overrides for the provided workspace that match the provided filters. These overrides take precedence over the workspace's default log stream.",
    successDescription: 'Resource log stream override',
  })
  .input(
    type({
      'ownerId?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'logStreamId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'resourceId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'setting?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'send' | 'drop'").describe('Whether to send logs or drop them.')).array(),
      ),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    }),
  )
  .output(
    type(
      Paths1logs1streams1resource1ResourceIdGetResponses200ContentApplication1jsonSchema,
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsStreamsResourceResourceId = os
  .route({
    method: 'GET',
    path: '/logs/streams/resource/{resourceId}',
    tags: ['Logs'],
    summary: 'Retrieve log stream override',
    description:
      "Returns log stream override information for the specified resource. A log stream override takes precedence over a workspace's default log stream.",
    successDescription: 'Resource log stream override',
  })
  .input(type({ resourceId: type('string') }))
  .output(
    type({
      'resourceId?': type('string').describe('The ID of the resource.'),
      'endpoint?': type('string').describe(
        'The endpoint to stream logs to. Must be present if setting is send. Cannot be present if setting is drop.',
      ),
      'setting?': Paths1logs1streams1resourceGetParameters3SchemaItems,
    }).describe('Resource log stream overrides'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLogsStreamsResourceResourceId = os
  .route({
    method: 'PUT',
    path: '/logs/streams/resource/{resourceId}',
    tags: ['Logs'],
    summary: 'Update log stream override',
    description:
      "Updates log stream override information for the specified resource. A log stream override takes precedence over a workspace's default log stream.",
  })
  .input(
    type({
      resourceId: type('string'),
      'endpoint?':
        Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesEndpoint,
      'token?':
        Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesToken,
      setting: Paths1logs1streams1resourceGetParameters3SchemaItems,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLogsStreamsResourceResourceId = os
  .route({
    method: 'DELETE',
    path: '/logs/streams/resource/{resourceId}',
    tags: ['Logs'],
    summary: 'Delete log stream override',
    description:
      "Removes the log stream override for the specified resource. After deletion, the resource will use the workspace's default log stream setting.",
    successStatus: 204,
    successDescription: 'Log stream setting deleted',
  })
  .input(type({ resourceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

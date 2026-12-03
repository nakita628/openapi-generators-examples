import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      ownerId: v.string(),
      startTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
        ),
      ),
      direction: v.optional(v.optional(v.picklist(['forward', 'backward']), 'backward')),
      resource: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      project: v.optional(v.string()),
      environment: v.optional(v.string()),
      region: v.optional(v.string()),
      instance: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      host: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      statusCode: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      method: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      task: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      taskRun: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      sandbox: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      build: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      level: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      text: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      path: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        hasMore: v.pipe(v.boolean(), v.description('True if there are more logs to fetch')),
        nextStartTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The start time to use in the next query to fetch the next set of logs'),
          v.metadata({ examples: ['2021-07-15T07:20:05.777035-07:00'] }),
        ),
        nextEndTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The end time to use in the next query to fetch the next set of logs'),
          v.metadata({ examples: ['2021-07-15T07:20:05.777035-07:00'] }),
        ),
        logs: v.array(Paths1logs1subscribeGetResponses101ContentApplication1jsonSchema),
      }),
      v.description('A run of a cron job'),
    ),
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
    v.object({
      ownerId: v.string(),
      startTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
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
    v.object({
      ownerId: v.string(),
      label: v.picklist(['instance', 'host', 'statusCode', 'method', 'level', 'type']),
      startTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.array(v.string()))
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
  .input(v.object({ ownerId: v.string() }))
  .output(
    v.pipe(
      v.partial(
        v.object({
          ownerId: v.pipe(v.string(), v.description('The ID of the owner.')),
          endpoint: v.pipe(v.string(), v.description('The endpoint to stream logs to.')),
          preview: v.lazy(
            () =>
              Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesPreview,
          ),
        }),
      ),
      v.description('Owner log stream settings'),
    ),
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
    v.object({
      ownerId: v.string(),
      endpoint: v.optional(v.pipe(v.string(), v.description('The endpoint to stream logs to.'))),
      token: v.optional(
        v.pipe(v.string(), v.description('The optional token to authenticate the log stream.')),
      ),
      preview: v.pipe(
        v.picklist(['send', 'drop']),
        v.description('Whether to send logs or drop them.'),
      ),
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
  .input(v.object({ ownerId: v.string() }))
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
    v.object({
      ownerId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      logStreamId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      resourceId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      setting: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.picklist(['send', 'drop']),
              v.description('Whether to send logs or drop them.'),
            ),
          ),
        ),
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(
    v.array(Paths1logs1streams1resource1ResourceIdGetResponses200ContentApplication1jsonSchema),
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
  .input(v.object({ resourceId: v.string() }))
  .output(
    v.pipe(
      v.partial(
        v.object({
          resourceId: v.pipe(v.string(), v.description('The ID of the resource.')),
          endpoint: v.pipe(
            v.string(),
            v.description(
              'The endpoint to stream logs to. Must be present if setting is send. Cannot be present if setting is drop.',
            ),
          ),
          setting: v.lazy(() => Paths1logs1streams1resourceGetParameters3SchemaItems),
        }),
      ),
      v.description('Resource log stream overrides'),
    ),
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
    v.object({
      resourceId: v.string(),
      endpoint: v.optional(
        v.lazy(
          () =>
            Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesEndpoint,
        ),
      ),
      token: v.optional(
        v.lazy(
          () =>
            Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesToken,
        ),
      ),
      setting: v.lazy(() => Paths1logs1streams1resourceGetParameters3SchemaItems),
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
  .input(v.object({ resourceId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

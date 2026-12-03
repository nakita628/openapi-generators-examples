import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      ownerId: z.string(),
      startTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2021-06-17T08:15:30Z'] })
        .exactOptional(),
      endTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2021-06-17T08:30:30Z'] })
        .exactOptional(),
      direction: z.enum(['forward', 'backward']).default('backward').exactOptional(),
      resource: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      project: z.string().exactOptional(),
      environment: z.string().exactOptional(),
      region: z.string().exactOptional(),
      instance: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      host: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      statusCode: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      method: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      task: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      taskRun: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sandbox: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      build: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      level: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      text: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      path: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        hasMore: z.boolean().meta({ description: 'True if there are more logs to fetch' }),
        nextStartTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The start time to use in the next query to fetch the next set of logs',
            examples: ['2021-07-15T07:20:05.777035-07:00'],
          }),
        nextEndTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The end time to use in the next query to fetch the next set of logs',
            examples: ['2021-07-15T07:20:05.777035-07:00'],
          }),
        logs: z.array(Paths1logs1subscribeGetResponses101ContentApplication1jsonSchema),
      })
      .meta({ description: 'A run of a cron job' }),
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
    z.object({
      ownerId: z.string(),
      startTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2021-06-17T08:15:30Z'] })
        .exactOptional(),
      endTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2021-06-17T08:30:30Z'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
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
    z.object({
      ownerId: z.string(),
      label: z.enum(['instance', 'host', 'statusCode', 'method', 'level', 'type']),
      startTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2021-06-17T08:15:30Z'] })
        .exactOptional(),
      endTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2021-06-17T08:30:30Z'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(z.string()))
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
  .input(z.object({ ownerId: z.string() }))
  .output(
    z
      .object({
        ownerId: z.string().meta({ description: 'The ID of the owner.' }).exactOptional(),
        endpoint: z
          .string()
          .meta({ description: 'The endpoint to stream logs to.' })
          .exactOptional(),
        preview: z
          .lazy(
            () =>
              Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesPreview,
          )
          .exactOptional(),
      })
      .meta({ description: 'Owner log stream settings' }),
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
    z.object({
      ownerId: z.string(),
      endpoint: z.string().meta({ description: 'The endpoint to stream logs to.' }).exactOptional(),
      token: z
        .string()
        .meta({ description: 'The optional token to authenticate the log stream.' })
        .exactOptional(),
      preview: z.enum(['send', 'drop']).meta({ description: 'Whether to send logs or drop them.' }),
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
  .input(z.object({ ownerId: z.string() }))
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
    z.object({
      ownerId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      logStreamId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      resourceId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      setting: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum(['send', 'drop']).meta({ description: 'Whether to send logs or drop them.' }),
          ),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(
    z.array(Paths1logs1streams1resource1ResourceIdGetResponses200ContentApplication1jsonSchema),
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
  .input(z.object({ resourceId: z.string() }))
  .output(
    z
      .object({
        resourceId: z.string().meta({ description: 'The ID of the resource.' }).exactOptional(),
        endpoint: z
          .string()
          .meta({
            description:
              'The endpoint to stream logs to. Must be present if setting is send. Cannot be present if setting is drop.',
          })
          .exactOptional(),
        setting: z.lazy(() => Paths1logs1streams1resourceGetParameters3SchemaItems).exactOptional(),
      })
      .meta({ description: 'Resource log stream overrides' }),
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
    z.object({
      resourceId: z.string(),
      endpoint: z
        .lazy(
          () =>
            Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesEndpoint,
        )
        .exactOptional(),
      token: z
        .lazy(
          () =>
            Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesToken,
        )
        .exactOptional(),
      setting: z.lazy(() => Paths1logs1streams1resourceGetParameters3SchemaItems),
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
  .input(z.object({ resourceId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

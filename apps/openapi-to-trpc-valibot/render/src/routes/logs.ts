import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogs: t.procedure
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
        direction: v.optional(v.picklist(['forward', 'backward']), 'backward'),
        resource: v.optional(v.array(v.string())),
        project: v.optional(v.string()),
        environment: v.optional(v.string()),
        region: v.optional(v.string()),
        instance: v.optional(v.array(v.string())),
        host: v.optional(v.array(v.string())),
        statusCode: v.optional(v.array(v.string())),
        method: v.optional(v.array(v.string())),
        task: v.optional(v.array(v.string())),
        taskRun: v.optional(v.array(v.string())),
        sandbox: v.optional(v.array(v.string())),
        build: v.optional(v.array(v.string())),
        level: v.optional(v.array(v.string())),
        type: v.optional(v.array(v.string())),
        text: v.optional(v.array(v.string())),
        path: v.optional(v.array(v.string())),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsSubscribe: t.procedure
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
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsValues: t.procedure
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
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
        ),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsStreamsOwnerOwnerId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLogsStreamsOwnerOwnerId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLogsStreamsOwnerOwnerId: t.procedure
    .input(v.object({ ownerId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsStreamsResource: t.procedure
    .input(
      v.object({
        ownerId: v.optional(v.array(v.string())),
        logStreamId: v.optional(v.array(v.string())),
        resourceId: v.optional(v.array(v.string())),
        setting: v.optional(
          v.array(
            v.pipe(
              v.picklist(['send', 'drop']),
              v.description('Whether to send logs or drop them.'),
            ),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
        ),
      }),
    )
    .output(
      v.array(Paths1logs1streams1resource1ResourceIdGetResponses200ContentApplication1jsonSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsStreamsResourceResourceId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLogsStreamsResourceResourceId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLogsStreamsResourceResourceId: t.procedure
    .input(v.object({ resourceId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

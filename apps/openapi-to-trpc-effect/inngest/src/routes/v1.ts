import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Events: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          received_before: Schema.optionalKey(Schema.String),
          received_after: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('1H ago, as an RFC3339 timestamp')),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
          ),
          name: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(
            Schema.Struct({
              internal_id: Schema.String.check(Schema.isULID()).annotate({
                description:
                  'Unique identifier used to represent this event internally and to the API.',
              }),
              accountID: Schema.String.check(Schema.isUUID()).annotate({
                description: 'Your account ID',
              }),
              environmentID: Schema.String.check(Schema.isUUID()).annotate({
                description: 'Your environment ID',
              }),
              source: Schema.String.annotate({
                description: 'The origin of the event, eg. "key" for an event key.',
              }),
              sourceID: Schema.optionalKey(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'The ID of the key used to deliver the event',
                }),
              ),
              receivedAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'When the event was received by Inngest' }),
              id: Schema.String.annotate({ description: 'The `id` field specified in the event' }),
              name: Schema.String.annotate({
                description: 'The `name` field specified in the event',
              }),
              data: Schema.Struct({}).annotate({
                description: 'The `data` field specified in the event',
              }),
              user: Schema.optionalKey(
                Schema.NullOr(Schema.Struct({})).annotate({
                  description: 'The `user` field specified in the event',
                }),
              ),
              ts: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The `ts` field specified in the event',
              }),
              v: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The `v` field specified in the event',
                }),
              ),
            }).annotate({
              description:
                'An event and metadata attached to the event returned from an API response',
            }),
          ),
          metadata: Schema.Struct({
            fetchedAt: Schema.String,
            cachedUntil: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsInternalID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ internalID: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            internal_id: Schema.String.check(Schema.isULID()).annotate({
              description:
                'Unique identifier used to represent this event internally and to the API.',
            }),
            accountID: Schema.String.check(Schema.isUUID()).annotate({
              description: 'Your account ID',
            }),
            environmentID: Schema.String.check(Schema.isUUID()).annotate({
              description: 'Your environment ID',
            }),
            source: Schema.String.annotate({
              description: 'The origin of the event, eg. "key" for an event key.',
            }),
            sourceID: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'The ID of the key used to deliver the event',
              }),
            ),
            receivedAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the event was received by Inngest' }),
            id: Schema.String.annotate({ description: 'The `id` field specified in the event' }),
            name: Schema.String.annotate({
              description: 'The `name` field specified in the event',
            }),
            data: Schema.Struct({}).annotate({
              description: 'The `data` field specified in the event',
            }),
            user: Schema.optionalKey(
              Schema.NullOr(Schema.Struct({})).annotate({
                description: 'The `user` field specified in the event',
              }),
            ),
            ts: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The `ts` field specified in the event',
            }),
            v: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The `v` field specified in the event',
              }),
            ),
          }).annotate({
            description:
              'An event and metadata attached to the event returned from an API response',
          }),
          metadata: Schema.Struct({
            fetchedAt: Schema.String,
            cachedUntil: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsInternalIDRuns: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ internalID: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(
            Schema.Struct({
              run_id: Schema.String.annotate({ description: 'The ID of the function run' }),
              run_started_at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'When the function run was scheduled' }),
              ended_at: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'If the function has ended, the end time.  A function has ended if the status is not Running.',
                }),
              ),
              status: Schema.Literals(['Running', 'Completed', 'Failed', 'Cancelled']).annotate({
                readOnly: true,
              }),
              output: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'Data returned from the function handler. The data structure returned will match what the function returns.',
                }),
              ),
              function_id: Schema.String,
              function_version: Schema.Number.check(Schema.isInt()),
              environment_id: Schema.String,
              event_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The internal ID of the triggering event, if the function was initialized via an event',
                }),
              ),
              batch_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The ID of the batch, if this function was initialized via a batch of events',
                }),
              ),
              original_run_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The run ID of the original run, if this is a replay',
                }),
              ),
              cron: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The cron used to initialize this scheduled function, if the function was initialized via a cron',
                }),
              ),
            }),
          ),
          metadata: Schema.Struct({
            fetchedAt: Schema.String,
            cachedUntil: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RunsRunID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ runID: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            run_id: Schema.String.annotate({ description: 'The ID of the function run' }),
            run_started_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the function run was scheduled' }),
            ended_at: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'If the function has ended, the end time.  A function has ended if the status is not Running.',
              }),
            ),
            status: Schema.Literals(['Running', 'Completed', 'Failed', 'Cancelled']).annotate({
              readOnly: true,
            }),
            output: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Data returned from the function handler. The data structure returned will match what the function returns.',
              }),
            ),
            function_id: Schema.String,
            function_version: Schema.Number.check(Schema.isInt()),
            environment_id: Schema.String,
            event_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The internal ID of the triggering event, if the function was initialized via an event',
              }),
            ),
            batch_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The ID of the batch, if this function was initialized via a batch of events',
              }),
            ),
            original_run_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The run ID of the original run, if this is a replay',
              }),
            ),
            cron: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The cron used to initialize this scheduled function, if the function was initialized via a cron',
              }),
            ),
          }),
          metadata: Schema.Struct({
            fetchedAt: Schema.String,
            cachedUntil: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RunsRunID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ runID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RunsRunIDJobs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ runID: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(
            Schema.Struct({
              at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'The time the job is scheduled to run' }),
              ),
              position: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description: 'The position of the job within the function queue',
                }),
              ),
              attempt: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description: 'The attempt number of the job',
                }),
              ),
            }).annotate({ description: 'A single job returned when listing jobs within a run ID' }),
          ),
          metadata: Schema.Struct({
            fetchedAt: Schema.String,
            cachedUntil: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Signals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signal: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The signal to resume.  This is a unique string, and represents a single run waiting for the signal via `step.waitForSignal`.',
            }),
          ),
          data: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The data to be sent to the waiting function run.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Cancellations: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String,
                environment_id: Schema.String,
                function_internal_id: Schema.String,
                function_id: Schema.String,
                started_before: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                started_after: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                if: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Cancellations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.annotate({
            description:
              'The client ID specified via the SDK for the app, eg: `new Inngest({ id: "this-id" })`',
          }),
          function_id: Schema.String.annotate({
            description: 'The function ID specified in the SDK',
          }),
          started_before: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          started_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          if: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String,
              environment_id: Schema.String,
              function_internal_id: Schema.String,
              function_id: Schema.String,
              started_before: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              started_after: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              if: Schema.optionalKey(Schema.String),
            }),
          ),
          error: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CancellationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Webhooks: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.suspend(() => WebhookResponse)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Webhooks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.suspend(() => CreateOrUpdateWebhookRequestBody)))
    .output(Schema.toStandardSchemaV1(Schema.suspend(() => WebhookResponse)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WebhooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.suspend(() => WebhookResponse)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'A custom descripter for the webhook endpoint' }),
          ),
          transform: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.suspend(() => WebhookResponse)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WebhooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'Unique identifier of the webhook endpoint',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

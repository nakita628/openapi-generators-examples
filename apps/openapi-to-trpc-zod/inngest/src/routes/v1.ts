import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Events: t.procedure
    .input(
      z.object({
        received_before: z.string().exactOptional(),
        received_after: z.string().default('1H ago, as an RFC3339 timestamp').exactOptional(),
        limit: z.number().min(1).max(100).exactOptional(),
        name: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(
          z
            .object({
              internal_id: z
                .ulid()
                .meta({
                  description:
                    'Unique identifier used to represent this event internally and to the API.',
                }),
              accountID: z.uuid().meta({ description: 'Your account ID' }),
              environmentID: z.uuid().meta({ description: 'Your environment ID' }),
              source: z
                .string()
                .meta({ description: 'The origin of the event, eg. "key" for an event key.' }),
              sourceID: z
                .uuid()
                .meta({ description: 'The ID of the key used to deliver the event' })
                .exactOptional(),
              receivedAt: z.iso
                .datetime({ offset: true })
                .meta({ description: 'When the event was received by Inngest' }),
              id: z.string().meta({ description: 'The `id` field specified in the event' }),
              name: z.string().meta({ description: 'The `name` field specified in the event' }),
              data: z.object({}).meta({ description: 'The `data` field specified in the event' }),
              user: z
                .object({})
                .nullable()
                .meta({ description: 'The `user` field specified in the event' })
                .exactOptional(),
              ts: z.int().meta({ description: 'The `ts` field specified in the event' }),
              v: z
                .string()
                .nullable()
                .meta({ description: 'The `v` field specified in the event' })
                .exactOptional(),
            })
            .meta({
              description:
                'An event and metadata attached to the event returned from an API response',
            }),
        ),
        metadata: z.object({
          fetchedAt: z.string(),
          cachedUntil: z.string().nullable().exactOptional(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsInternalID: t.procedure
    .input(z.object({ internalID: z.string() }))
    .output(
      z.object({
        data: z
          .object({
            internal_id: z
              .ulid()
              .meta({
                description:
                  'Unique identifier used to represent this event internally and to the API.',
              }),
            accountID: z.uuid().meta({ description: 'Your account ID' }),
            environmentID: z.uuid().meta({ description: 'Your environment ID' }),
            source: z
              .string()
              .meta({ description: 'The origin of the event, eg. "key" for an event key.' }),
            sourceID: z
              .uuid()
              .meta({ description: 'The ID of the key used to deliver the event' })
              .exactOptional(),
            receivedAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'When the event was received by Inngest' }),
            id: z.string().meta({ description: 'The `id` field specified in the event' }),
            name: z.string().meta({ description: 'The `name` field specified in the event' }),
            data: z.object({}).meta({ description: 'The `data` field specified in the event' }),
            user: z
              .object({})
              .nullable()
              .meta({ description: 'The `user` field specified in the event' })
              .exactOptional(),
            ts: z.int().meta({ description: 'The `ts` field specified in the event' }),
            v: z
              .string()
              .nullable()
              .meta({ description: 'The `v` field specified in the event' })
              .exactOptional(),
          })
          .meta({
            description:
              'An event and metadata attached to the event returned from an API response',
          }),
        metadata: z.object({
          fetchedAt: z.string(),
          cachedUntil: z.string().nullable().exactOptional(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsInternalIDRuns: t.procedure
    .input(z.object({ internalID: z.string() }))
    .output(
      z.object({
        data: z.array(
          z.object({
            run_id: z.string().meta({ description: 'The ID of the function run' }),
            run_started_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'When the function run was scheduled' }),
            ended_at: z
              .string()
              .nullable()
              .meta({
                description:
                  'If the function has ended, the end time.  A function has ended if the status is not Running.',
              })
              .exactOptional(),
            status: z
              .enum(['Running', 'Completed', 'Failed', 'Cancelled'])
              .meta({ readOnly: true }),
            output: z
              .string()
              .nullable()
              .meta({
                description:
                  'Data returned from the function handler. The data structure returned will match what the function returns.',
              })
              .exactOptional(),
            function_id: z.string(),
            function_version: z.int(),
            environment_id: z.string(),
            event_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'The internal ID of the triggering event, if the function was initialized via an event',
              })
              .exactOptional(),
            batch_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'The ID of the batch, if this function was initialized via a batch of events',
              })
              .exactOptional(),
            original_run_id: z
              .string()
              .nullable()
              .meta({ description: 'The run ID of the original run, if this is a replay' })
              .exactOptional(),
            cron: z
              .string()
              .nullable()
              .meta({
                description:
                  'The cron used to initialize this scheduled function, if the function was initialized via a cron',
              })
              .exactOptional(),
          }),
        ),
        metadata: z.object({
          fetchedAt: z.string(),
          cachedUntil: z.string().nullable().exactOptional(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RunsRunID: t.procedure
    .input(z.object({ runID: z.string() }))
    .output(
      z.object({
        data: z.object({
          run_id: z.string().meta({ description: 'The ID of the function run' }),
          run_started_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the function run was scheduled' }),
          ended_at: z
            .string()
            .nullable()
            .meta({
              description:
                'If the function has ended, the end time.  A function has ended if the status is not Running.',
            })
            .exactOptional(),
          status: z.enum(['Running', 'Completed', 'Failed', 'Cancelled']).meta({ readOnly: true }),
          output: z
            .string()
            .nullable()
            .meta({
              description:
                'Data returned from the function handler. The data structure returned will match what the function returns.',
            })
            .exactOptional(),
          function_id: z.string(),
          function_version: z.int(),
          environment_id: z.string(),
          event_id: z
            .string()
            .nullable()
            .meta({
              description:
                'The internal ID of the triggering event, if the function was initialized via an event',
            })
            .exactOptional(),
          batch_id: z
            .string()
            .nullable()
            .meta({
              description:
                'The ID of the batch, if this function was initialized via a batch of events',
            })
            .exactOptional(),
          original_run_id: z
            .string()
            .nullable()
            .meta({ description: 'The run ID of the original run, if this is a replay' })
            .exactOptional(),
          cron: z
            .string()
            .nullable()
            .meta({
              description:
                'The cron used to initialize this scheduled function, if the function was initialized via a cron',
            })
            .exactOptional(),
        }),
        metadata: z.object({
          fetchedAt: z.string(),
          cachedUntil: z.string().nullable().exactOptional(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RunsRunID: t.procedure.input(z.object({ runID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1RunsRunIDJobs: t.procedure
    .input(z.object({ runID: z.string() }))
    .output(
      z.object({
        data: z.array(
          z
            .object({
              at: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The time the job is scheduled to run' })
                .exactOptional(),
              position: z
                .int()
                .min(0)
                .meta({ description: 'The position of the job within the function queue' })
                .exactOptional(),
              attempt: z
                .int()
                .min(0)
                .meta({ description: 'The attempt number of the job' })
                .exactOptional(),
            })
            .meta({ description: 'A single job returned when listing jobs within a run ID' }),
        ),
        metadata: z.object({
          fetchedAt: z.string(),
          cachedUntil: z.string().nullable().exactOptional(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Signals: t.procedure
    .input(
      z.object({
        signal: z
          .string()
          .meta({
            description:
              'The signal to resume.  This is a unique string, and represents a single run waiting for the signal via `step.waitForSignal`.',
          })
          .exactOptional(),
        data: z
          .string()
          .meta({ description: 'The data to be sent to the waiting function run.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ run_id: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Cancellations: t.procedure
    .output(
      z.object({
        data: z
          .array(
            z.object({
              id: z.string(),
              environment_id: z.string(),
              function_internal_id: z.string(),
              function_id: z.string(),
              started_before: z.iso.datetime({ offset: true }),
              started_after: z.iso.datetime({ offset: true }).exactOptional(),
              if: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Cancellations: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .meta({
            description:
              'The client ID specified via the SDK for the app, eg: `new Inngest({ id: "this-id" })`',
          }),
        function_id: z.string().meta({ description: 'The function ID specified in the SDK' }),
        started_before: z.iso.datetime({ offset: true }),
        started_after: z.iso.datetime({ offset: true }).exactOptional(),
        if: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            id: z.string(),
            environment_id: z.string(),
            function_internal_id: z.string(),
            function_id: z.string(),
            started_before: z.iso.datetime({ offset: true }),
            started_after: z.iso.datetime({ offset: true }).exactOptional(),
            if: z.string().exactOptional(),
          })
          .exactOptional(),
        error: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CancellationsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Webhooks: t.procedure.output(z.lazy(() => WebhookResponse)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Webhooks: t.procedure
    .input(z.lazy(() => CreateOrUpdateWebhookRequestBody))
    .output(z.lazy(() => WebhookResponse))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WebhooksId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.lazy(() => WebhookResponse))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WebhooksId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z
          .string()
          .meta({ description: 'A custom descripter for the webhook endpoint' })
          .exactOptional(),
        transform: z
          .string()
          .meta({
            description:
              'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
          })
          .exactOptional(),
      }),
    )
    .output(z.lazy(() => WebhookResponse))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WebhooksId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        data: z
          .object({
            id: z
              .uuid()
              .meta({ description: 'Unique identifier of the webhook endpoint' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { os } from '@orpc/server'
import * as z from 'zod'

export const getV1Events = os
  .route({
    method: 'GET',
    path: '/v1/events',
    tags: ['Events'],
    summary: 'List events',
    description: 'Fetches recent events from your environment.',
    successDescription: 'The response when listing events.',
  })
  .input(
    z.object({
      received_before: z.string().exactOptional(),
      received_after: z.string().default('1H ago, as an RFC3339 timestamp').exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(100),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EventsInternalID = os
  .route({
    method: 'GET',
    path: '/v1/events/{internalID}',
    tags: ['Events'],
    summary: 'Get an event',
    description: 'Retrieve a single event within your environment, given its internal ID',
    successDescription: 'The response when fetching an event',
  })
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
          description: 'An event and metadata attached to the event returned from an API response',
        }),
      metadata: z.object({
        fetchedAt: z.string(),
        cachedUntil: z.string().nullable().exactOptional(),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EventsInternalIDRuns = os
  .route({
    method: 'GET',
    path: '/v1/events/{internalID}/runs',
    tags: ['Events'],
    summary: 'List event function runs',
    description: 'Returns function runs initialized by the given event',
    successDescription: 'The response when fetching function runs',
  })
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
      ),
      metadata: z.object({
        fetchedAt: z.string(),
        cachedUntil: z.string().nullable().exactOptional(),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RunsRunID = os
  .route({
    method: 'GET',
    path: '/v1/runs/{runID}',
    tags: ['Function runs'],
    summary: 'Get a function run',
    description: 'Returns a single function run by its run ID',
    successDescription: 'The response when fetching a function run',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1RunsRunID = os
  .route({
    method: 'DELETE',
    path: '/v1/runs/{runID}',
    tags: ['Function runs'],
    summary: 'Cancel a function run',
    description:
      'Cancels a running function immediately.  No new steps will run after a function is cancelled.',
  })
  .input(z.object({ runID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RunsRunIDJobs = os
  .route({
    method: 'GET',
    path: '/v1/runs/{runID}/jobs',
    tags: ['Function runs'],
    summary: 'Fetch function run jobs',
    description:
      "An endpoint to fetch a subset of the function run's jobs within the function_id queue, in order of earliest to latest. This primarily allows you to see the order of the run's jobs within the function queue.\n\nA single function enqueues all function run jobs wihtin the same queue.  This endpoint fetches a subset of jobs for a given function run.\n\nThis endpoint is rate limited and cached for 5 seconds.",
    successDescription: 'The response when fetching function runs',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Signals = os
  .route({
    method: 'POST',
    path: '/v1/signals',
    tags: ['Signals'],
    summary: 'Resume signal',
    description: 'Sends data to resume a given signal',
    successDescription: 'The run ID of the run resumed.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Cancellations = os
  .route({
    method: 'GET',
    path: '/v1/cancellations',
    tags: ['Cancellations'],
    summary: 'List cancellations',
    description: 'Returns all cancellations in your environment',
    successDescription: 'The response when listing cancellations',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Cancellations = os
  .route({
    method: 'POST',
    path: '/v1/cancellations',
    tags: ['Cancellations'],
    summary: 'Create a cancellation',
    description:
      'Creates a bulk cancellation, cancelling all functions in the given time range matching an optional expression',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CancellationsId = os
  .route({
    method: 'DELETE',
    path: '/v1/cancellations/{id}',
    tags: ['Cancellations'],
    summary: 'Delete a cancellation',
    description:
      'Delete a cancellation, preventing the cancellation from stopping function runs between the given dates with a given expression.',
    successDescription: 'Cancellation deleted',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Webhooks = os
  .route({
    method: 'GET',
    path: '/v1/webhooks',
    tags: ['Webhooks'],
    summary: 'Get webhooks',
    description: 'Get all webhook endpoints in the given environment.',
  })
  .output(z.lazy(() => WebhookResponse))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Webhooks = os
  .route({
    method: 'POST',
    path: '/v1/webhooks',
    tags: ['Webhooks'],
    summary: 'Create webhook',
    description: 'Create a new webhook endpoint with the given configuration.',
  })
  .input(z.lazy(() => CreateOrUpdateWebhookRequestBody))
  .output(z.lazy(() => WebhookResponse))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WebhooksId = os
  .route({
    method: 'GET',
    path: '/v1/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Get webhook',
    description: "Get a webhook endpoint's configuration",
  })
  .input(z.object({ id: z.string() }))
  .output(z.lazy(() => WebhookResponse))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WebhooksId = os
  .route({
    method: 'PUT',
    path: '/v1/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Update webhook',
    description: "Update a webhook endpoint's configuration",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1WebhooksId = os
  .route({
    method: 'DELETE',
    path: '/v1/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Delete webhook',
    description: 'Delete a webhook endpoint',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

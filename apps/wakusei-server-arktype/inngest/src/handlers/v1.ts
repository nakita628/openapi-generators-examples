import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'received_before?': type('string'),
      'received_after?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 100'),
      'name?': type('string'),
      'cursor?': type('string'),
    }),
  )
  .output(
    type({
      data: type(
        type({
          internal_id: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/).describe(
            'Unique identifier used to represent this event internally and to the API.',
          ),
          accountID: type('string.uuid').describe('Your account ID'),
          environmentID: type('string.uuid').describe('Your environment ID'),
          source: type('string').describe('The origin of the event, eg. "key" for an event key.'),
          'sourceID?': type('string.uuid').describe('The ID of the key used to deliver the event'),
          receivedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the event was received by Inngest'),
          id: type('string').describe('The `id` field specified in the event'),
          name: type('string').describe('The `name` field specified in the event'),
          data: type({}).describe('The `data` field specified in the event'),
          'user?': type(type({})).or('null').describe('The `user` field specified in the event'),
          ts: type('number.integer').describe('The `ts` field specified in the event'),
          'v?': type('string | null').describe('The `v` field specified in the event'),
        }).describe('An event and metadata attached to the event returned from an API response'),
      ).array(),
      metadata: type({ fetchedAt: 'string', 'cachedUntil?': 'string | null' }),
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
  .input(type({ internalID: type('string') }))
  .output(
    type({
      data: type({
        internal_id: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/).describe(
          'Unique identifier used to represent this event internally and to the API.',
        ),
        accountID: type('string.uuid').describe('Your account ID'),
        environmentID: type('string.uuid').describe('Your environment ID'),
        source: type('string').describe('The origin of the event, eg. "key" for an event key.'),
        'sourceID?': type('string.uuid').describe('The ID of the key used to deliver the event'),
        receivedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the event was received by Inngest'),
        id: type('string').describe('The `id` field specified in the event'),
        name: type('string').describe('The `name` field specified in the event'),
        data: type({}).describe('The `data` field specified in the event'),
        'user?': type(type({})).or('null').describe('The `user` field specified in the event'),
        ts: type('number.integer').describe('The `ts` field specified in the event'),
        'v?': type('string | null').describe('The `v` field specified in the event'),
      }).describe('An event and metadata attached to the event returned from an API response'),
      metadata: type({ fetchedAt: 'string', 'cachedUntil?': 'string | null' }),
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
  .input(type({ internalID: type('string') }))
  .output(
    type({
      data: type(
        type({
          run_id: type('string').describe('The ID of the function run'),
          run_started_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the function run was scheduled'),
          'ended_at?': type('string | null').describe(
            'If the function has ended, the end time.  A function has ended if the status is not Running.',
          ),
          status: "'Running' | 'Completed' | 'Failed' | 'Cancelled'",
          'output?': type('string | null').describe(
            'Data returned from the function handler. The data structure returned will match what the function returns.',
          ),
          function_id: 'string',
          function_version: 'number.integer',
          environment_id: 'string',
          'event_id?': type('string | null').describe(
            'The internal ID of the triggering event, if the function was initialized via an event',
          ),
          'batch_id?': type('string | null').describe(
            'The ID of the batch, if this function was initialized via a batch of events',
          ),
          'original_run_id?': type('string | null').describe(
            'The run ID of the original run, if this is a replay',
          ),
          'cron?': type('string | null').describe(
            'The cron used to initialize this scheduled function, if the function was initialized via a cron',
          ),
        }),
      ).array(),
      metadata: type({ fetchedAt: 'string', 'cachedUntil?': 'string | null' }),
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
  .input(type({ runID: type('string') }))
  .output(
    type({
      data: type({
        run_id: type('string').describe('The ID of the function run'),
        run_started_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the function run was scheduled'),
        'ended_at?': type('string | null').describe(
          'If the function has ended, the end time.  A function has ended if the status is not Running.',
        ),
        status: "'Running' | 'Completed' | 'Failed' | 'Cancelled'",
        'output?': type('string | null').describe(
          'Data returned from the function handler. The data structure returned will match what the function returns.',
        ),
        function_id: 'string',
        function_version: 'number.integer',
        environment_id: 'string',
        'event_id?': type('string | null').describe(
          'The internal ID of the triggering event, if the function was initialized via an event',
        ),
        'batch_id?': type('string | null').describe(
          'The ID of the batch, if this function was initialized via a batch of events',
        ),
        'original_run_id?': type('string | null').describe(
          'The run ID of the original run, if this is a replay',
        ),
        'cron?': type('string | null').describe(
          'The cron used to initialize this scheduled function, if the function was initialized via a cron',
        ),
      }),
      metadata: type({ fetchedAt: 'string', 'cachedUntil?': 'string | null' }),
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
  .input(type({ runID: type('string') }))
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
  .input(type({ runID: type('string') }))
  .output(
    type({
      data: type(
        type({
          'at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The time the job is scheduled to run'),
          'position?': type('number.integer >= 0').describe(
            'The position of the job within the function queue',
          ),
          'attempt?': type('number.integer >= 0').describe('The attempt number of the job'),
        }).describe('A single job returned when listing jobs within a run ID'),
      ).array(),
      metadata: type({ fetchedAt: 'string', 'cachedUntil?': 'string | null' }),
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
    type({
      'signal?': type('string').describe(
        'The signal to resume.  This is a unique string, and represents a single run waiting for the signal via `step.waitForSignal`.',
      ),
      'data?': type('string').describe('The data to be sent to the waiting function run.'),
    }),
  )
  .output(type({ 'run_id?': 'string' }))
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
    type({
      'data?': type(
        type({
          id: 'string',
          environment_id: 'string',
          function_internal_id: 'string',
          function_id: 'string',
          started_before: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'started_after?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'if?': 'string',
        }),
      ).array(),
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
    type({
      app_id: type('string').describe(
        'The client ID specified via the SDK for the app, eg: `new Inngest({ id: "this-id" })`',
      ),
      function_id: type('string').describe('The function ID specified in the SDK'),
      started_before: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'started_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'if?': 'string',
    }),
  )
  .output(
    type({
      'data?': type({
        id: 'string',
        environment_id: 'string',
        function_internal_id: 'string',
        function_id: 'string',
        started_before: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'started_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'if?': 'string',
      }),
      'error?': 'string',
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Webhooks = os
  .route({
    method: 'GET',
    path: '/v1/webhooks',
    tags: ['Webhooks'],
    summary: 'Get webhooks',
    description: 'Get all webhook endpoints in the given environment.',
  })
  .output(WebhookResponse)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Webhooks = os
  .route({
    method: 'POST',
    path: '/v1/webhooks',
    tags: ['Webhooks'],
    summary: 'Create webhook',
    description: 'Create a new webhook endpoint with the given configuration.',
  })
  .input(CreateOrUpdateWebhookRequestBody)
  .output(WebhookResponse)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WebhooksId = os
  .route({
    method: 'GET',
    path: '/v1/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Get webhook',
    description: "Get a webhook endpoint's configuration",
  })
  .input(type({ id: type('string') }))
  .output(WebhookResponse)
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
    type({
      id: type('string'),
      'name?': type('string').describe('A custom descripter for the webhook endpoint'),
      'transform?': type('string').describe(
        'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
      ),
    }),
  )
  .output(WebhookResponse)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1WebhooksId = os
  .route({
    method: 'DELETE',
    path: '/v1/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Delete webhook',
    description: 'Delete a webhook endpoint',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      'data?': type({
        'id?': type('string.uuid').describe('Unique identifier of the webhook endpoint'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EventBatchEstimateInstantFeesInputSchema,
  EventBatchInputSchema,
  EventCreatedSchema,
  EventEstimateFeesInputSchema,
  EventEstimateInstantFeesInputSchema,
  EventInputSchema,
  EventSchema,
  EventsCreatedSchema,
  EventsPaginatedSchema,
  FeesEstimateSchema,
  FeesSchema,
} from '../components'

export const getEvents = os
  .route({
    method: 'GET',
    path: '/events',
    tags: ['events'],
    summary: 'List all events',
    description: 'This endpoint is used for retrieving all events.',
    successDescription: 'Events',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      external_subscription_id: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })),
      ),
      code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['event-123'] }))),
      timestamp_from_started_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      timestamp_from: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
        ),
      ),
      timestamp_to: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
        ),
      ),
    }),
  )
  .output(EventsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvents = os
  .route({
    method: 'POST',
    path: '/events',
    tags: ['events'],
    summary: 'Send a usage event',
    description:
      'This endpoint is used for transmitting a usage measurement event to a subscription.',
    successDescription: 'Event',
  })
  .input(EventInputSchema)
  .output(EventCreatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsBatch = os
  .route({
    method: 'POST',
    path: '/events/batch',
    tags: ['events'],
    summary: 'Batch multiple events',
    description:
      'This endpoint can be used to send a batch of usage records. Each request must include at least one event and may include up to 100 events.',
    successDescription: 'Event received',
  })
  .input(EventBatchInputSchema)
  .output(EventsCreatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsEstimateFees = os
  .route({
    method: 'POST',
    path: '/events/estimate_fees',
    tags: ['events'],
    summary: 'Estimate fees for a pay in advance charge',
    description:
      'Estimate the fees that would be created after reception of an event for a billable metric attached to one or multiple pay in advance charges',
    successDescription: 'Fees estimate',
  })
  .input(EventEstimateFeesInputSchema)
  .output(FeesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsEstimateInstantFees = os
  .route({
    method: 'POST',
    path: '/events/estimate_instant_fees',
    tags: ['events'],
    summary: 'Estimate instant fees for a pay in advance charge',
    description:
      'Estimate the fees that would be created after reception of an event for a billable metric attached to one or multiple pay in advance standard or percentage charges',
    successDescription: 'Fees estimate',
  })
  .input(EventEstimateInstantFeesInputSchema)
  .output(FeesEstimateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsBatchEstimateInstantFees = os
  .route({
    method: 'POST',
    path: '/events/batch_estimate_instant_fees',
    tags: ['events'],
    summary: 'Batch estimate instant fees for a pay in advance charge',
    description:
      'Estimate the fees that would be created after reception of an event for a billable metric attached to one or multiple pay in advance standard or percentage charges',
    successDescription: 'Fees estimate',
  })
  .input(EventBatchEstimateInstantFeesInputSchema)
  .output(FeesEstimateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsTransactionId = os
  .route({
    method: 'GET',
    path: '/events/{transaction_id}',
    tags: ['events'],
    summary: 'Retrieve a specific event',
    description:
      'This endpoint is used for retrieving a specific usage measurement event that has been sent to a subscription.\n\nNote that transaction_id is unique per external_subscription_id so multiple subscriptions can share the same transaction_id. This endpoint will only return the first event found with the given transaction_id.\n\nWARNING: If your Lago organization is configured to use the ClickHouse-based event pipeline, multiple events can share the same `transaction_id` (with different timestamps). This endpoint will only return the first event found.\n',
    successDescription: 'Event',
  })
  .input(
    v.object({
      transaction_id: v.pipe(v.string(), v.metadata({ examples: ['transaction_1234567890'] })),
    }),
  )
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      external_subscription_id: z
        .string()
        .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
        .exactOptional(),
      code: z
        .string()
        .meta({ examples: ['event-123'] })
        .exactOptional(),
      timestamp_from_started_at: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      timestamp_from: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2022-08-08T00:00:00Z'] })
        .exactOptional(),
      timestamp_to: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2022-08-08T00:00:00Z'] })
        .exactOptional(),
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
  .input(z.object({ transaction_id: z.string().meta({ examples: ['transaction_1234567890'] }) }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

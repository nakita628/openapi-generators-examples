import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'external_subscription_id?': type('string'),
      'code?': type('string'),
      'timestamp_from_started_at?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'timestamp_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'timestamp_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
  .input(type({ transaction_id: type('string') }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

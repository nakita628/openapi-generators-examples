import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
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
          .boolean()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents: t.procedure
    .input(EventInputSchema)
    .output(EventCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsBatch: t.procedure
    .input(EventBatchInputSchema)
    .output(EventsCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEstimateFees: t.procedure
    .input(EventEstimateFeesInputSchema)
    .output(FeesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEstimateInstantFees: t.procedure
    .input(EventEstimateInstantFeesInputSchema)
    .output(FeesEstimateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsBatchEstimateInstantFees: t.procedure
    .input(EventBatchEstimateInstantFeesInputSchema)
    .output(FeesEstimateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsTransactionId: t.procedure
    .input(z.object({ transaction_id: z.string().meta({ examples: ['transaction_1234567890'] }) }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

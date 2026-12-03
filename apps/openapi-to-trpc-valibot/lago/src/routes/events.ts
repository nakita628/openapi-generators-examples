import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          external_subscription_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          code: v.pipe(v.string(), v.metadata({ examples: ['event-123'] })),
          timestamp_from_started_at: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          timestamp_from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
          ),
          timestamp_to: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
          ),
        }),
      ),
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
    .input(
      v.object({
        transaction_id: v.pipe(v.string(), v.metadata({ examples: ['transaction_1234567890'] })),
      }),
    )
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

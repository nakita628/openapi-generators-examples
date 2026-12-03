import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          external_subscription_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
            }),
          ),
          code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['event-123'] })),
          timestamp_from_started_at: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          timestamp_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-08-08T00:00:00Z'] }),
          ),
          timestamp_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-08-08T00:00:00Z'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventsPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents: t.procedure
    .input(Schema.toStandardSchemaV1(EventInputSchema))
    .output(Schema.toStandardSchemaV1(EventCreatedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsBatch: t.procedure
    .input(Schema.toStandardSchemaV1(EventBatchInputSchema))
    .output(Schema.toStandardSchemaV1(EventsCreatedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEstimateFees: t.procedure
    .input(Schema.toStandardSchemaV1(EventEstimateFeesInputSchema))
    .output(Schema.toStandardSchemaV1(FeesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEstimateInstantFees: t.procedure
    .input(Schema.toStandardSchemaV1(EventEstimateInstantFeesInputSchema))
    .output(Schema.toStandardSchemaV1(FeesEstimateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsBatchEstimateInstantFees: t.procedure
    .input(Schema.toStandardSchemaV1(EventBatchEstimateInstantFeesInputSchema))
    .output(Schema.toStandardSchemaV1(FeesEstimateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsTransactionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.String.annotate({
            jsonSchemaExamples: ['transaction_1234567890'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

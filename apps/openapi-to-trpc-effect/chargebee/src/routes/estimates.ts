import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EstimateSchema } from '../components'

const t = initTRPC.create()

export const estimatesRouter = t.router({
  postEstimatesCreateSubscriptionForItems: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          estimate: EstimateSchema.annotate({
            description: 'Resource object representing estimate\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEstimatesPaymentSchedules: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          estimate: EstimateSchema.annotate({
            description: 'Resource object representing estimate\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEstimatesCreateInvoiceForItems: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          estimate: EstimateSchema.annotate({
            description: 'Resource object representing estimate\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEstimatesGiftSubscriptionForItems: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          estimate: EstimateSchema.annotate({
            description: 'Resource object representing estimate\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEstimatesUpdateSubscriptionForItems: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          estimate: EstimateSchema.annotate({
            description: 'Resource object representing estimate\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

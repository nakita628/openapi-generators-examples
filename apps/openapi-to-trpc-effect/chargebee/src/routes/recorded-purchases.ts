import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CustomerSchema, RecordedPurchaseSchema } from '../components'

const t = initTRPC.create()

export const recordedPurchasesRouter = t.router({
  getRecordedPurchasesRecordedPurchaseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'recorded-purchase-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recorded_purchase: RecordedPurchaseSchema.annotate({
            description: 'Resource object representing Recorded purchase\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecordedPurchases: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recorded_purchase: RecordedPurchaseSchema.annotate({
            description:
              'The `recorded_purchase` job object returned when the request is accepted synchronously. Includes `status` and linked resources when the async job completes. Synchronous API errors (for example, invalid `app_id` or a malformed request) occur before this object is returned.\n',
          }),
          customer: CustomerSchema.annotate({
            description: 'Resource object representing customer\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

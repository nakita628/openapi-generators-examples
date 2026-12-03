import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CustomerSchema, RecordedPurchaseSchema } from '../components'

const t = initTRPC.create()

export const recordedPurchasesRouter = t.router({
  getRecordedPurchasesRecordedPurchaseId: t.procedure
    .input(z.object({ 'recorded-purchase-id': z.string() }))
    .output(
      z
        .object({
          recorded_purchase: RecordedPurchaseSchema.meta({
            description: 'Resource object representing Recorded purchase\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecordedPurchases: t.procedure
    .output(
      z
        .object({
          recorded_purchase: RecordedPurchaseSchema.meta({
            description:
              'The `recorded_purchase` job object returned when the request is accepted synchronously. Includes `status` and linked resources when the async job completes. Synchronous API errors (for example, invalid `app_id` or a malformed request) occur before this object is returned.\n',
          }),
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

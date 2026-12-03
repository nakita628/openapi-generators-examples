import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CustomerSchema, RecordedPurchaseSchema } from '../components'

const t = initTRPC.create()

export const recordedPurchasesRouter = t.router({
  getRecordedPurchasesRecordedPurchaseId: t.procedure
    .input(v.object({ 'recorded-purchase-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          recorded_purchase: v.pipe(
            RecordedPurchaseSchema,
            v.description('Resource object representing Recorded purchase\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecordedPurchases: t.procedure
    .output(
      v.pipe(
        v.object({
          recorded_purchase: v.pipe(
            RecordedPurchaseSchema,
            v.description(
              'The `recorded_purchase` job object returned when the request is accepted synchronously. Includes `status` and linked resources when the async job completes. Synchronous API errors (for example, invalid `app_id` or a malformed request) occur before this object is returned.\n',
            ),
          ),
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

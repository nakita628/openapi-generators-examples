import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BatchListSchema,
  BatchSchema,
  CreateBatchRequestSchema,
  DeletedBatchSchema,
} from '../components'

const t = initTRPC.create()

export const batchesRouter = t.router({
  getBatches: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Pagination cursor from a previous response')),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 100),
          v.description(
            'Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound.',
          ),
        ),
        status: v.optional(
          v.pipe(
            v.literal('completed'),
            v.description(
              'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
            ),
          ),
        ),
      }),
    )
    .output(BatchListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBatches: t.procedure
    .input(CreateBatchRequestSchema)
    .output(BatchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchesId: t.procedure
    .input(
      v.object({ id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Batch ID.')) }),
    )
    .output(BatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBatchesId: t.procedure
    .input(
      v.object({ id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Batch ID.')) }),
    )
    .output(DeletedBatchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBatchesIdCancel: t.procedure
    .input(
      v.object({ id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Batch ID.')) }),
    )
    .output(BatchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

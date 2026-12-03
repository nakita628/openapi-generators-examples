import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Pagination cursor from a previous response' })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .default(100)
          .meta({
            description:
              'Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound.',
          })
          .exactOptional(),
        status: z
          .literal('completed')
          .meta({
            description:
              'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
          })
          .exactOptional(),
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
    .input(z.object({ id: z.string().min(1).meta({ description: 'Batch ID.' }) }))
    .output(BatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBatchesId: t.procedure
    .input(z.object({ id: z.string().min(1).meta({ description: 'Batch ID.' }) }))
    .output(DeletedBatchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBatchesIdCancel: t.procedure
    .input(z.object({ id: z.string().min(1).meta({ description: 'Batch ID.' }) }))
    .output(BatchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

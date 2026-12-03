import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BulkSendJobGetResponseSchema, BulkSendJobListResponseSchema } from '../components'

const t = initTRPC.create()

export const bulkSendJobRouter = t.router({
  getBulkSendJobBulkSendJobId: t.procedure
    .input(
      v.object({
        bulk_send_job_id: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        page_size: v.optional(v.pipe(v.number(), v.integer()), 20),
      }),
    )
    .output(BulkSendJobGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkSendJobList: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        page_size: v.optional(v.pipe(v.number(), v.integer()), 20),
      }),
    )
    .output(BulkSendJobListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

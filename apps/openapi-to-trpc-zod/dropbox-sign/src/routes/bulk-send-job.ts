import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BulkSendJobGetResponseSchema, BulkSendJobListResponseSchema } from '../components'

const t = initTRPC.create()

export const bulkSendJobRouter = t.router({
  getBulkSendJobBulkSendJobId: t.procedure
    .input(
      z.object({
        bulk_send_job_id: z.string(),
        page: z.int().default(1).exactOptional(),
        page_size: z.int().default(20).exactOptional(),
      }),
    )
    .output(BulkSendJobGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkSendJobList: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        page_size: z.int().default(20).exactOptional(),
      }),
    )
    .output(BulkSendJobListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

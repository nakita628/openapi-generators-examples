import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SubmitDataQueryRequestSchema } from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  getQueryJobs: t.procedure
    .input(
      z.object({
        queryStatus: z
          .enum(['accepted', 'in_progress', 'completed', 'failed', 'cancelled'])
          .exactOptional(),
        pageSize: z.int().max(100).default(20).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryJobs: t.procedure.input(SubmitDataQueryRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQueryJobsJobId: t.procedure.input(z.object({ 'job-id': z.uuid().length(36) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteQueryJobsJobId: t.procedure
    .input(z.object({ 'job-id': z.uuid().length(64) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

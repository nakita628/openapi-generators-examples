import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JobIdSchema, RequestSchema, ResponseSchema } from '../components'

const t = initTRPC.create()

export const vrpRouter = t.router({
  postVrp: t.procedure
    .input(RequestSchema)
    .output(ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVrpOptimize: t.procedure
    .input(RequestSchema)
    .output(JobIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVrpSolutionJobId: t.procedure
    .input(z.object({ jobId: z.string() }))
    .output(ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

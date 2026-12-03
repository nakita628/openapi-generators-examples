import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ jobId: v.string() }))
    .output(ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

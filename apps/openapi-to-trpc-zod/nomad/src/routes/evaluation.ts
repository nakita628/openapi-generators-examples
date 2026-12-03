import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AllocationListStubSchema, EvaluationSchema } from '../components'

const t = initTRPC.create()

export const evaluationRouter = t.router({
  getEvaluationEvalID: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        evalID: z.string(),
      }),
    )
    .output(EvaluationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvaluationEvalIDAllocations: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        evalID: z.string(),
      }),
    )
    .output(z.array(AllocationListStubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

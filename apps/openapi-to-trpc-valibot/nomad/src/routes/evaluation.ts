import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AllocationListStubSchema, EvaluationSchema } from '../components'

const t = initTRPC.create()

export const evaluationRouter = t.router({
  getEvaluationEvalID: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        evalID: v.string(),
      }),
    )
    .output(EvaluationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvaluationEvalIDAllocations: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        evalID: v.string(),
      }),
    )
    .output(v.array(AllocationListStubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

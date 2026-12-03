import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AllocationResponseSchema } from '../components'

const t = initTRPC.create()

export const allocationRouter = t.router({
  getAllocation: t.procedure
    .input(
      v.object({
        window: v.string(),
        aggregate: v.optional(v.string()),
        step: v.optional(v.string()),
        accumulate: v.optional(v.boolean()),
      }),
    )
    .output(AllocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

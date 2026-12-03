import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTargetsForPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const policyTargetsRouter = t.router({
  postPolicyTargetsPolicyName: t.procedure
    .input(
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        marker: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
        ),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
      }),
    )
    .output(ListTargetsForPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

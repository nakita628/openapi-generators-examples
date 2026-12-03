import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ScalingPolicyListStubSchema, ScalingPolicySchema } from '../components'

const t = initTRPC.create()

export const scalingRouter = t.router({
  getScalingPolicies: t.procedure
    .input(
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          wait: v.string(),
          stale: v.string(),
          prefix: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
          next_token: v.string(),
        }),
      ),
    )
    .output(v.array(ScalingPolicyListStubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScalingPolicyPolicyID: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        policyID: v.string(),
      }),
    )
    .output(ScalingPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ScalingPolicyListStubSchema, ScalingPolicySchema } from '../components'

const t = initTRPC.create()

export const scalingRouter = t.router({
  getScalingPolicies: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(ScalingPolicyListStubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScalingPolicyPolicyID: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        policyID: z.string(),
      }),
    )
    .output(ScalingPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

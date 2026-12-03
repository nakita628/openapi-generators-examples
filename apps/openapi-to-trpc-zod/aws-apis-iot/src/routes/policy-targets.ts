import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTargetsForPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const policyTargetsRouter = t.router({
  postPolicyTargetsPolicyName: t.procedure
    .input(
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        pageSize: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListTargetsForPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

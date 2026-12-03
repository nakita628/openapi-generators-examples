import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessEndpointPolicyRouter = t.router({
  getActionModifyVerifiedAccessEndpointPolicy: t.procedure
    .input(
      z.object({
        VerifiedAccessEndpointId: z.string(),
        PolicyEnabled: z.boolean(),
        PolicyDocument: z.string().exactOptional(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifyVerifiedAccessEndpointPolicy'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessEndpointPolicy: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyVerifiedAccessEndpointPolicy'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

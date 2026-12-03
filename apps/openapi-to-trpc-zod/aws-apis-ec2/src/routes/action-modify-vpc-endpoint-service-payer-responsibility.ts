import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyVpcEndpointServicePayerResponsibilityRouter = t.router({
  getActionModifyVpcEndpointServicePayerResponsibility: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        ServiceId: z.string(),
        PayerResponsibility: z.literal('ServiceOwner'),
        Action: z.literal('ModifyVpcEndpointServicePayerResponsibility'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcEndpointServicePayerResponsibility: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyVpcEndpointServicePayerResponsibility'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

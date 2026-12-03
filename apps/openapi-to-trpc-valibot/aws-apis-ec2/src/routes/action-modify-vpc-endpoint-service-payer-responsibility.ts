import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyVpcEndpointServicePayerResponsibilityRouter = t.router({
  getActionModifyVpcEndpointServicePayerResponsibility: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        ServiceId: v.string(),
        PayerResponsibility: v.literal('ServiceOwner'),
        Action: v.literal('ModifyVpcEndpointServicePayerResponsibility'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcEndpointServicePayerResponsibility: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyVpcEndpointServicePayerResponsibility'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

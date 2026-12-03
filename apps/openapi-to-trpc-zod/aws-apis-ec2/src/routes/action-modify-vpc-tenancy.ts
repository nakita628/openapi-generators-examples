import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyVpcTenancyRouter = t.router({
  getActionModifyVpcTenancy: t.procedure
    .input(
      z.object({
        VpcId: z.string(),
        InstanceTenancy: z.literal('default'),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifyVpcTenancy'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcTenancy: t.procedure
    .input(z.object({ Action: z.literal('ModifyVpcTenancy'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

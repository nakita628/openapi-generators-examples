import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SecurityGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionAttachClassicLinkVpcRouter = t.router({
  getActionAttachClassicLinkVpc: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        SecurityGroupId: z.array(z.intersection(SecurityGroupIdSchema, z.any())),
        InstanceId: z.string(),
        VpcId: z.string(),
        Action: z.literal('AttachClassicLinkVpc'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachClassicLinkVpc: t.procedure
    .input(
      z.object({ Action: z.literal('AttachClassicLinkVpc'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

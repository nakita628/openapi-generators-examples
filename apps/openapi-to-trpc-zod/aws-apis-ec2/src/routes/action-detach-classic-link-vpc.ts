import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDetachClassicLinkVpcRouter = t.router({
  getActionDetachClassicLinkVpc: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        InstanceId: z.string(),
        VpcId: z.string(),
        Action: z.literal('DetachClassicLinkVpc'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachClassicLinkVpc: t.procedure
    .input(
      z.object({ Action: z.literal('DetachClassicLinkVpc'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyIpamResourceCidrRouter = t.router({
  getActionModifyIpamResourceCidr: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        ResourceId: z.string(),
        ResourceCidr: z.string(),
        ResourceRegion: z.string(),
        CurrentIpamScopeId: z.string(),
        DestinationIpamScopeId: z.string().exactOptional(),
        Monitored: z.boolean(),
        Action: z.literal('ModifyIpamResourceCidr'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIpamResourceCidr: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyIpamResourceCidr'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetIpamAddressHistoryRouter = t.router({
  getActionGetIpamAddressHistory: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        Cidr: z.string(),
        IpamScopeId: z.string(),
        VpcId: z.string().exactOptional(),
        StartTime: z.iso.datetime({ offset: true }).exactOptional(),
        EndTime: z.iso.datetime({ offset: true }).exactOptional(),
        MaxResults: z.int().min(1).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('GetIpamAddressHistory'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIpamAddressHistory: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('GetIpamAddressHistory'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

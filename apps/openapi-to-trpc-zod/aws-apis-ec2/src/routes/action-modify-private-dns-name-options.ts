import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyPrivateDnsNameOptionsRouter = t.router({
  getActionModifyPrivateDnsNameOptions: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        InstanceId: z.string(),
        PrivateDnsHostnameType: z.enum(['ip-name', 'resource-name']).exactOptional(),
        EnableResourceNameDnsARecord: z.boolean().exactOptional(),
        EnableResourceNameDnsAAAARecord: z.boolean().exactOptional(),
        Action: z.literal('ModifyPrivateDnsNameOptions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyPrivateDnsNameOptions: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyPrivateDnsNameOptions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

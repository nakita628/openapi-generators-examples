import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyClusterSubnetGroupRouter = t.router({
  getActionModifyClusterSubnetGroup: t.procedure
    .input(
      z.object({
        ClusterSubnetGroupName: z.string().max(2147483647),
        Description: z.string().max(2147483647).exactOptional(),
        SubnetIds: z.array(z.intersection(StringSchema, z.any())),
        Action: z.literal('ModifyClusterSubnetGroup'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyClusterSubnetGroup: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyClusterSubnetGroup'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

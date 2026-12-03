import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateClusterSubnetGroupRouter = t.router({
  getActionCreateClusterSubnetGroup: t.procedure
    .input(
      z.object({
        ClusterSubnetGroupName: z.string().max(2147483647),
        Description: z.string().max(2147483647),
        SubnetIds: z.array(z.intersection(StringSchema, z.any())),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('CreateClusterSubnetGroup'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateClusterSubnetGroup: t.procedure
    .input(
      z.object({ Action: z.literal('CreateClusterSubnetGroup'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

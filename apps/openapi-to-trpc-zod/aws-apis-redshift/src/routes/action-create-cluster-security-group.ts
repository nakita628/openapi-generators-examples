import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateClusterSecurityGroupRouter = t.router({
  getActionCreateClusterSecurityGroup: t.procedure
    .input(
      z.object({
        ClusterSecurityGroupName: z.string().max(2147483647),
        Description: z.string().max(2147483647),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('CreateClusterSecurityGroup'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateClusterSecurityGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateClusterSecurityGroup'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

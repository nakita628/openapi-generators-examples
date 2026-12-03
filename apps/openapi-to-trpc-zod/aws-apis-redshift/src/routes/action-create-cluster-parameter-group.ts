import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateClusterParameterGroupRouter = t.router({
  getActionCreateClusterParameterGroup: t.procedure
    .input(
      z.object({
        ParameterGroupName: z.string().max(2147483647),
        ParameterGroupFamily: z.string().max(2147483647),
        Description: z.string().max(2147483647),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('CreateClusterParameterGroup'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateClusterParameterGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateClusterParameterGroup'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateClusterParameterGroupRouter = t.router({
  getActionCreateClusterParameterGroup: t.procedure
    .input(
      v.object({
        ParameterGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        ParameterGroupFamily: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Description: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        Action: v.literal('CreateClusterParameterGroup'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateClusterParameterGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateClusterParameterGroup'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

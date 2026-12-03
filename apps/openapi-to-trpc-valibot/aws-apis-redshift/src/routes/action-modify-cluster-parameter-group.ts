import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyClusterParameterGroupRouter = t.router({
  getActionModifyClusterParameterGroup: t.procedure
    .input(
      v.object({
        ParameterGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Parameters: v.array(v.intersect([ParameterSchema, v.any()])),
        Action: v.literal('ModifyClusterParameterGroup'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyClusterParameterGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyClusterParameterGroup'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

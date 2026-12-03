import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const ActionResetDBClusterParameterGroupRouter = t.router({
  getActionResetDBClusterParameterGroup: t.procedure
    .input(
      v.object({
        DBClusterParameterGroupName: v.string(),
        ResetAllParameters: v.optional(v.boolean()),
        Parameters: v.optional(v.array(v.intersect([ParameterSchema, v.any()]))),
        Action: v.literal('ResetDBClusterParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetDBClusterParameterGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('ResetDBClusterParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

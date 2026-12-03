import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBClusterParameterGroupRouter = t.router({
  getActionModifyDBClusterParameterGroup: t.procedure
    .input(
      v.object({
        DBClusterParameterGroupName: v.string(),
        Parameters: v.array(v.intersect([ParameterSchema, v.any()])),
        Action: v.literal('ModifyDBClusterParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBClusterParameterGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyDBClusterParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBClusterParameterGroupRouter = t.router({
  getActionModifyDBClusterParameterGroup: t.procedure
    .input(
      z.object({
        DBClusterParameterGroupName: z.string(),
        Parameters: z.array(z.intersection(ParameterSchema, z.any())),
        Action: z.literal('ModifyDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBClusterParameterGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

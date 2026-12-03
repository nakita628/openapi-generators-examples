import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const ActionResetDBClusterParameterGroupRouter = t.router({
  getActionResetDBClusterParameterGroup: t.procedure
    .input(
      z.object({
        DBClusterParameterGroupName: z.string(),
        ResetAllParameters: z.boolean().exactOptional(),
        Parameters: z.array(z.intersection(ParameterSchema, z.any())).exactOptional(),
        Action: z.literal('ResetDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetDBClusterParameterGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('ResetDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const ActionResetClusterParameterGroupRouter = t.router({
  getActionResetClusterParameterGroup: t.procedure
    .input(
      z.object({
        ParameterGroupName: z.string().max(2147483647),
        ResetAllParameters: z.boolean().exactOptional(),
        Parameters: z.array(z.intersection(ParameterSchema, z.any())).exactOptional(),
        Action: z.literal('ResetClusterParameterGroup'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetClusterParameterGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('ResetClusterParameterGroup'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

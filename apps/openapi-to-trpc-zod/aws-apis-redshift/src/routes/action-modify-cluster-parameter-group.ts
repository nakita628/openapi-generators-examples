import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyClusterParameterGroupRouter = t.router({
  getActionModifyClusterParameterGroup: t.procedure
    .input(
      z.object({
        ParameterGroupName: z.string().max(2147483647),
        Parameters: z.array(z.intersection(ParameterSchema, z.any())),
        Action: z.literal('ModifyClusterParameterGroup'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyClusterParameterGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyClusterParameterGroup'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

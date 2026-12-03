import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const ActionResetDBParameterGroupRouter = t.router({
  getActionResetDBParameterGroup: t.procedure
    .input(
      z.object({
        DBParameterGroupName: z.string(),
        ResetAllParameters: z.boolean().exactOptional(),
        Parameters: z.array(z.intersection(ParameterSchema, z.any())).exactOptional(),
        Action: z.literal('ResetDBParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetDBParameterGroup: t.procedure
    .input(
      z.object({ Action: z.literal('ResetDBParameterGroup'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

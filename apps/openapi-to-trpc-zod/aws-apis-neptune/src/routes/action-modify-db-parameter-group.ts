import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBParameterGroupRouter = t.router({
  getActionModifyDBParameterGroup: t.procedure
    .input(
      z.object({
        DBParameterGroupName: z.string(),
        Parameters: z.array(z.intersection(ParameterSchema, z.any())),
        Action: z.literal('ModifyDBParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBParameterGroup: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyDBParameterGroup'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

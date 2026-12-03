import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBParameterGroupRouter = t.router({
  getActionCreateDBParameterGroup: t.procedure
    .input(
      z.object({
        DBParameterGroupName: z.string(),
        DBParameterGroupFamily: z.string(),
        Description: z.string(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('CreateDBParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBParameterGroup: t.procedure
    .input(
      z.object({ Action: z.literal('CreateDBParameterGroup'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

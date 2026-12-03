import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBParameterGroupRouter = t.router({
  getActionCreateDBParameterGroup: t.procedure
    .input(
      v.object({
        DBParameterGroupName: v.string(),
        DBParameterGroupFamily: v.string(),
        Description: v.string(),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        Action: v.literal('CreateDBParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBParameterGroup: t.procedure
    .input(
      v.object({ Action: v.literal('CreateDBParameterGroup'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

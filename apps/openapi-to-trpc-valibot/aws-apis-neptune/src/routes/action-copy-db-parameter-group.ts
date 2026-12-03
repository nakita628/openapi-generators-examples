import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCopyDBParameterGroupRouter = t.router({
  getActionCopyDBParameterGroup: t.procedure
    .input(
      v.object({
        SourceDBParameterGroupIdentifier: v.string(),
        TargetDBParameterGroupIdentifier: v.string(),
        TargetDBParameterGroupDescription: v.string(),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        Action: v.literal('CopyDBParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopyDBParameterGroup: t.procedure
    .input(
      v.object({ Action: v.literal('CopyDBParameterGroup'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

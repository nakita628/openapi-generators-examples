import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, UserAuthConfigSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBProxyRouter = t.router({
  getActionModifyDBProxy: t.procedure
    .input(
      v.object({
        DBProxyName: v.string(),
        NewDBProxyName: v.optional(v.string()),
        Auth: v.optional(v.array(UserAuthConfigSchema)),
        RequireTLS: v.optional(v.boolean()),
        IdleClientTimeout: v.optional(v.pipe(v.number(), v.integer())),
        DebugLogging: v.optional(v.boolean()),
        RoleArn: v.optional(v.string()),
        SecurityGroups: v.optional(v.array(StringSchema)),
        Action: v.literal('ModifyDBProxy'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBProxy: t.procedure
    .input(v.object({ Action: v.literal('ModifyDBProxy'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

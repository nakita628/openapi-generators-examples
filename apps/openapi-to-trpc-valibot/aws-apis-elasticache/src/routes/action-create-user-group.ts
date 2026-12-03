import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema, UserIdSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateUserGroupRouter = t.router({
  getActionCreateUserGroup: t.procedure
    .input(
      v.object({
        UserGroupId: v.string(),
        Engine: v.pipe(v.string(), v.regex(/[a-zA-Z]*/)),
        UserIds: v.optional(v.pipe(v.array(UserIdSchema), v.minLength(1))),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        Action: v.literal('CreateUserGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateUserGroup: t.procedure
    .input(v.object({ Action: v.literal('CreateUserGroup'), Version: v.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserIdSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyUserGroupRouter = t.router({
  getActionModifyUserGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserGroupId: Schema.String,
          UserIdsToAdd: Schema.optionalKey(Schema.Array(UserIdSchema).check(Schema.isMinLength(1))),
          UserIdsToRemove: Schema.optionalKey(
            Schema.Array(UserIdSchema).check(Schema.isMinLength(1)),
          ),
          Action: Schema.Literal('ModifyUserGroup'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyUserGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyUserGroup'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

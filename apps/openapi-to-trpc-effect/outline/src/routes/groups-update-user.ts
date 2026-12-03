import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GroupMembershipSchema, GroupSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const groupsUpdateUserRouter = t.router({
  postGroupsUpdateUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the group',
          }),
          userId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the user whose membership should be updated',
          }),
          permission: Schema.Literals(['member', 'admin']).annotate({
            description: 'The permission the user should have within the group',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              users: Schema.optionalKey(Schema.Array(UserSchema)),
              groups: Schema.optionalKey(Schema.Array(GroupSchema)),
              groupMemberships: Schema.optionalKey(Schema.Array(GroupMembershipSchema)),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

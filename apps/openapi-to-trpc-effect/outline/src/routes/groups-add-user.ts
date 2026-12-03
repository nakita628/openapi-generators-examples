import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GroupMembershipSchema, GroupSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const groupsAddUserRouter = t.router({
  postGroupsAddUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the group',
          }),
          userId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the user to add to the group',
          }),
          permission: Schema.optionalKey(
            Schema.Literals(['member', 'admin']).annotate({
              description:
                "The permission level for the user within the group. When omitted for a new membership this defaults to `member`, and an existing membership's permission is left unchanged.",
            }),
          ),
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

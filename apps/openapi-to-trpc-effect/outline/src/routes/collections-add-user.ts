import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MembershipSchema, PermissionSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const collectionsAddUserRouter = t.router({
  postCollectionsAddUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the collection',
          }),
          userId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the user to add to the collection',
          }),
          permission: Schema.optionalKey(PermissionSchema),
          owner: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the user is an owner of the collection. Owners are responsible for the collection and can manage its access. An owner must be granted the manage permission.',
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
              memberships: Schema.optionalKey(Schema.Array(MembershipSchema)),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

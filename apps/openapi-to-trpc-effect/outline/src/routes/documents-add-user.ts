import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MembershipSchema, PermissionSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const documentsAddUserRouter = t.router({
  postDocumentsAddUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
          userId: Schema.String.check(Schema.isUUID()),
          permission: Schema.optionalKey(PermissionSchema),
          owner: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the user is an owner of the document. Owners are responsible for the document and can manage its access. An owner must be granted the manage permission.',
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

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CollectionGroupMembershipSchema, PermissionSchema } from '../components'

const t = initTRPC.create()

export const documentsAddGroupRouter = t.router({
  postDocumentsAddGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
          groupId: Schema.String.check(Schema.isUUID()),
          permission: Schema.optionalKey(PermissionSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              groupMemberships: Schema.optionalKey(Schema.Array(CollectionGroupMembershipSchema)),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

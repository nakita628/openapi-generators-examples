import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CollectionGroupMembershipSchema, PermissionSchema } from '../components'

const t = initTRPC.create()

export const collectionsAddGroupRouter = t.router({
  postCollectionsAddGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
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
              collectionGroupMemberships: Schema.optionalKey(
                Schema.Array(CollectionGroupMembershipSchema),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

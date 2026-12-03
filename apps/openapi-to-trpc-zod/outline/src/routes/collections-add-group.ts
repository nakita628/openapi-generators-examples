import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CollectionGroupMembershipSchema, PermissionSchema } from '../components'

const t = initTRPC.create()

export const collectionsAddGroupRouter = t.router({
  postCollectionsAddGroup: t.procedure
    .input(
      z.object({ id: z.uuid(), groupId: z.uuid(), permission: PermissionSchema.exactOptional() }),
    )
    .output(
      z.object({
        data: z
          .object({
            collectionGroupMemberships: z.array(CollectionGroupMembershipSchema).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

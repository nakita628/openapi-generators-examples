import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CollectionGroupMembershipSchema, PermissionSchema } from '../components'

const t = initTRPC.create()

export const documentsAddGroupRouter = t.router({
  postDocumentsAddGroup: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
        groupId: z.uuid(),
        permission: PermissionSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({ groupMemberships: z.array(CollectionGroupMembershipSchema).exactOptional() })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

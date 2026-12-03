import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CollectionGroupMembershipSchema,
  GroupSchema,
  PaginationSchema,
  PermissionSchema,
} from '../components'

const t = initTRPC.create()

export const collectionsGroupMembershipsRouter = t.router({
  postCollectionsGroupMemberships: t.procedure
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          id: z.uuid().meta({ description: 'Identifier for the collection' }),
          query: z
            .string()
            .meta({ description: 'Filter memberships by group names', examples: ['developers'] })
            .exactOptional(),
          permission: PermissionSchema.exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z
          .object({
            groups: z.array(GroupSchema).exactOptional(),
            collectionGroupMemberships: z.array(CollectionGroupMembershipSchema).exactOptional(),
          })
          .exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

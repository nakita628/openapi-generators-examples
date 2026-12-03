import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CollectionGroupMembershipSchema,
  GroupSchema,
  PaginationSchema,
  PermissionSchema,
} from '../components'

const t = initTRPC.create()

export const documentsGroupMembershipsRouter = t.router({
  postDocumentsGroupMemberships: t.procedure
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          id: z
            .string()
            .meta({
              description:
                'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            }),
          query: z
            .string()
            .meta({ description: 'Filter memberships by group names' })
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
            groupMemberships: z.array(CollectionGroupMembershipSchema).exactOptional(),
          })
          .exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

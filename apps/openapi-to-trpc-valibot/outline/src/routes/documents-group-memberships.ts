import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.intersect([
        PaginationSchema,
        v.object({
          id: v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            ),
          ),
          query: v.optional(v.pipe(v.string(), v.description('Filter memberships by group names'))),
          permission: v.optional(PermissionSchema),
        }),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              groups: v.array(GroupSchema),
              groupMemberships: v.array(CollectionGroupMembershipSchema),
            }),
          ),
          pagination: PaginationSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

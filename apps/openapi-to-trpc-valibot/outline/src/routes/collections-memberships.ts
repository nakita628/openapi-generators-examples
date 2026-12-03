import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MembershipSchema, PaginationSchema, PermissionSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const collectionsMembershipsRouter = t.router({
  postCollectionsMemberships: t.procedure
    .input(
      v.intersect([
        PaginationSchema,
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifier for the collection'),
          ),
          query: v.optional(
            v.pipe(
              v.string(),
              v.description('Filter memberships by user names'),
              v.metadata({ examples: ['jenny'] }),
            ),
          ),
          permission: v.optional(PermissionSchema),
        }),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({ users: v.array(UserSchema), memberships: v.array(MembershipSchema) }),
          ),
          pagination: PaginationSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

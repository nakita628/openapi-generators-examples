import { os } from '@orpc/server'
import * as v from 'valibot'
import { MembershipSchema, PaginationSchema, PermissionSchema, UserSchema } from '../components'

export const postCollectionsMemberships = os
  .route({
    method: 'POST',
    path: '/collections.memberships',
    tags: ['Collections'],
    summary: 'List all collection memberships',
    description:
      "This method allows you to list a collections individual memberships. It's important to note that memberships returned from this endpoint do not include group memberships.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

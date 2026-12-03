import { os } from '@orpc/server'
import * as v from 'valibot'
import { MembershipSchema, PermissionSchema, UserSchema } from '../components'

export const postCollectionsAddUser = os
  .route({
    method: 'POST',
    path: '/collections.add_user',
    tags: ['Collections'],
    summary: 'Add a collection user',
    description: 'This method allows you to add a user membership to the specified collection.',
  })
  .input(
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
      userId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier for the user to add to the collection'),
      ),
      permission: v.optional(PermissionSchema),
      owner: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the user is an owner of the collection. Owners are responsible for the collection and can manage its access. An owner must be granted the manage permission.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({ users: v.array(UserSchema), memberships: v.array(MembershipSchema) }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

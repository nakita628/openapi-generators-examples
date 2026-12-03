import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string.uuid').describe('Identifier for the collection'),
      userId: type('string.uuid').describe('Identifier for the user to add to the collection'),
      'permission?': PermissionSchema,
      'owner?': type('boolean').describe(
        'Whether the user is an owner of the collection. Owners are responsible for the collection and can manage its access. An owner must be granted the manage permission.',
      ),
    }),
  )
  .output(
    type({
      'data?': type({
        'users?': type(UserSchema).array(),
        'memberships?': type(MembershipSchema).array(),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

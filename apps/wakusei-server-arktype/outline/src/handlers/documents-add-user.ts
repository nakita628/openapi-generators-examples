import { os } from '@orpc/server'
import { type } from 'arktype'
import { MembershipSchema, PermissionSchema, UserSchema } from '../components'

export const postDocumentsAddUser = os
  .route({
    method: 'POST',
    path: '/documents.add_user',
    tags: ['Documents'],
    summary: 'Add a document user',
    description: 'This method allows you to add a user membership to the specified document.',
  })
  .input(
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      userId: 'string.uuid',
      'permission?': PermissionSchema,
      'owner?': type('boolean').describe(
        'Whether the user is an owner of the document. Owners are responsible for the document and can manage its access. An owner must be granted the manage permission.',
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

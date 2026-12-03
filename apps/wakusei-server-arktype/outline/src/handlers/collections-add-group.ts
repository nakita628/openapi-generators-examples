import { os } from '@orpc/server'
import { type } from 'arktype'
import { CollectionGroupMembershipSchema, PermissionSchema } from '../components'

export const postCollectionsAddGroup = os
  .route({
    method: 'POST',
    path: '/collections.add_group',
    tags: ['Collections'],
    summary: 'Add a group to a collection',
    description: 'This method allows you to give all members in a group access to a collection.',
  })
  .input(type({ id: 'string.uuid', groupId: 'string.uuid', 'permission?': PermissionSchema }))
  .output(
    type({
      'data?': type({
        'collectionGroupMemberships?': type(CollectionGroupMembershipSchema).array(),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

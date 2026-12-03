import { os } from '@orpc/server'
import { type } from 'arktype'
import { CollectionGroupMembershipSchema, PermissionSchema } from '../components'

export const postDocumentsAddGroup = os
  .route({
    method: 'POST',
    path: '/documents.add_group',
    tags: ['Documents'],
    summary: 'Add a group to a document',
    description: 'This method allows you to give all members in a group access to a document.',
  })
  .input(
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      groupId: 'string.uuid',
      'permission?': PermissionSchema,
    }),
  )
  .output(
    type({ 'data?': type({ 'groupMemberships?': type(CollectionGroupMembershipSchema).array() }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

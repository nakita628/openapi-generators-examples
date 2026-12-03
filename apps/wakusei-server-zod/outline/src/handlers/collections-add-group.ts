import { os } from '@orpc/server'
import * as z from 'zod'
import { CollectionGroupMembershipSchema, PermissionSchema } from '../components'

export const postCollectionsAddGroup = os
  .route({
    method: 'POST',
    path: '/collections.add_group',
    tags: ['Collections'],
    summary: 'Add a group to a collection',
    description: 'This method allows you to give all members in a group access to a collection.',
  })
  .input(
    z.object({ id: z.uuid(), groupId: z.uuid(), permission: PermissionSchema.exactOptional() }),
  )
  .output(
    z.object({
      data: z
        .object({
          collectionGroupMemberships: z.array(CollectionGroupMembershipSchema).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

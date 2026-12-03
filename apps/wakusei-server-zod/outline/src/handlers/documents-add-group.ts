import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
      groupId: z.uuid(),
      permission: PermissionSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .object({ groupMemberships: z.array(CollectionGroupMembershipSchema).exactOptional() })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

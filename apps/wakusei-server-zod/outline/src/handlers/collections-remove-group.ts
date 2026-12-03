import { os } from '@orpc/server'
import * as z from 'zod'

export const postCollectionsRemoveGroup = os
  .route({
    method: 'POST',
    path: '/collections.remove_group',
    tags: ['Collections'],
    summary: 'Remove a collection group',
    description:
      'This method allows you to revoke all members in a group access to a collection. Note that members of the group may still retain access through other groups or individual memberships.',
  })
  .input(
    z.object({
      id: z.uuid().meta({ description: 'Identifier for the collection' }),
      groupId: z.uuid(),
    }),
  )
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

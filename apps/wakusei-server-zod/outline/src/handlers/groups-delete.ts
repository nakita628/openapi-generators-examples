import { os } from '@orpc/server'
import * as z from 'zod'

export const postGroupsDelete = os
  .route({
    method: 'POST',
    path: '/groups.delete',
    tags: ['Groups'],
    summary: 'Delete a group',
    description:
      'Deleting a group will cause all of its members to lose access to any collections the group has previously been added to. This action can’t be undone so please be careful.',
  })
  .input(z.object({ id: z.uuid() }))
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'

export const postUsersDelete = os
  .route({
    method: 'POST',
    path: '/users.delete',
    tags: ['Users'],
    summary: 'Delete a user',
    description:
      'Deleting a user removes the object entirely. In almost every circumstance it is preferable to suspend a user, as a deleted user can be recreated by signing in with SSO again.',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the user.' }) }))
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

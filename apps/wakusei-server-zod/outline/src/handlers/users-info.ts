import { os } from '@orpc/server'
import * as z from 'zod'
import { PolicySchema, UserSchema } from '../components'

export const postUsersInfo = os
  .route({
    method: 'POST',
    path: '/users.info',
    tags: ['Users'],
    summary: 'Retrieve a user',
    description:
      'Retrieve the details of a user by their unique identifier, including their name, email, avatar, and role within the workspace.',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the user.' }) }))
  .output(
    z.object({ data: UserSchema.exactOptional(), policies: z.array(PolicySchema).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

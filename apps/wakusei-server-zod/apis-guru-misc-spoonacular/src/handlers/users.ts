import { os } from '@orpc/server'
import * as z from 'zod'

export const postUsersConnect = os
  .route({
    method: 'POST',
    path: '/users/connect',
    tags: ['meal planning'],
    summary: 'Connect User',
    description:
      "In order to call user-specific endpoints, you need to connect your app's users to spoonacular users.",
    successDescription: 'Success',
  })
  .input(
    z
      .object({
        email: z.string().min(1),
        firstName: z.string().min(1),
        lastName: z.string().min(1),
        username: z.string().min(1),
      })
      .meta({ description: '' }),
  )
  .output(
    z.object({ hash: z.string().min(1), username: z.string().min(1) }).meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

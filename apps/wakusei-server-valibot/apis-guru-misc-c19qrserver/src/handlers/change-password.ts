import { os } from '@orpc/server'
import * as v from 'valibot'

export const postChangePassword = os
  .route({
    method: 'POST',
    path: '/changePassword',
    tags: ['Passwords'],
    summary: 'Used for changing your password',
    description: 'Pass in your old password and your new password',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        old_password: v.pipe(
          v.string(),
          v.description('The old (current) password'),
          v.metadata({ examples: ['hunter3'] }),
        ),
        password: v.pipe(
          v.string(),
          v.description('The new password'),
          v.metadata({ examples: ['hunter4'] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

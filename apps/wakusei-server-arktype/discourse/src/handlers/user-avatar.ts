import { os } from '@orpc/server'
import { type } from 'arktype'

export const postUserAvatarUsernameRefreshGravatarJson = os
  .route({
    method: 'POST',
    path: '/user_avatar/{username}/refresh_gravatar.json',
    tags: ['Users', 'Admin'],
    summary: 'Refresh gravatar',
    successDescription: 'response',
  })
  .input(type({ username: type('string') }))
  .output(
    type({
      gravatar_upload_id: 'number.integer | null',
      gravatar_avatar_template: 'string | null',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

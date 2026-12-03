import { os } from '@orpc/server'
import * as z from 'zod'

export const postUserAvatarUsernameRefreshGravatarJson = os
  .route({
    method: 'POST',
    path: '/user_avatar/{username}/refresh_gravatar.json',
    tags: ['Users', 'Admin'],
    summary: 'Refresh gravatar',
    successDescription: 'response',
  })
  .input(z.object({ username: z.string() }))
  .output(
    z.strictObject({
      gravatar_avatar_template: z.string().nullable(),
      gravatar_upload_id: z.int().nullable(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

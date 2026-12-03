import { os } from '@orpc/server'
import * as v from 'valibot'

export const postUserAvatarUsernameRefreshGravatarJson = os
  .route({
    method: 'POST',
    path: '/user_avatar/{username}/refresh_gravatar.json',
    tags: ['Users', 'Admin'],
    summary: 'Refresh gravatar',
    successDescription: 'response',
  })
  .input(v.object({ username: v.string() }))
  .output(
    v.strictObject({
      gravatar_upload_id: v.nullable(v.pipe(v.number(), v.integer())),
      gravatar_avatar_template: v.nullable(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

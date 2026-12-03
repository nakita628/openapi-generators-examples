import { os } from '@orpc/server'
import * as z from 'zod'
import { GetAuthorizationByUserResponseSchema } from '../components'

export const getAuthorizationUsers = os
  .route({
    method: 'GET',
    path: '/authorization/users',
    tags: ['Users'],
    summary:
      'NEW Gets the authorization scopes that the specified user has granted the application.',
    description:
      'NEW Gets the authorization scopes that the specified user(s) have granted the application.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
    successDescription: 'Successfully retrieved user authorization.',
  })
  .input(
    z.object({
      user_id: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .output(GetAuthorizationByUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      user_id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(GetAuthorizationByUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

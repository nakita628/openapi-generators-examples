import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      user_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .output(GetAuthorizationByUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

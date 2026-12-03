import { os } from '@orpc/server'
import { type } from 'arktype'
import { AuthTokenSchema, UserDataSchema } from '../components'

export const postAccountsUserTokenAccountTypeAccountName = os
  .route({
    method: 'POST',
    path: '/accounts/{userToken}/{accountType}/{accountName}',
    tags: ['accounts'],
    description: 'Inserts a new account for a user',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userToken: type('string'),
      accountType: type('string'),
      accountName: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'authTokens?': type(AuthTokenSchema).array(),
      'features?': type('string[]'),
      'password?': type('string'),
      'userData?': type(UserDataSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

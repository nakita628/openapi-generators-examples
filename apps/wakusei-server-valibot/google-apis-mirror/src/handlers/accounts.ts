import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      userToken: v.string(),
      accountType: v.string(),
      accountName: v.string(),
      alt: v.optional(v.optional(v.literal('json'), 'json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      authTokens: v.optional(v.array(AuthTokenSchema)),
      features: v.optional(v.array(v.string())),
      password: v.optional(v.string()),
      userData: v.optional(v.array(UserDataSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

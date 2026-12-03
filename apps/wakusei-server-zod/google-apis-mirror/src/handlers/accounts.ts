import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      userToken: z.string(),
      accountType: z.string(),
      accountName: z.string(),
      alt: z.literal('json').default('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().default(true).exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      authTokens: z.array(AuthTokenSchema).exactOptional(),
      features: z.array(z.string()).exactOptional(),
      password: z.string().exactOptional(),
      userData: z.array(UserDataSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

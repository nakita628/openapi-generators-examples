import { os } from '@orpc/server'
import { CreateAccountRequestSchema, CreateAccountResponseSchema } from '../components'

export const postCreateAccount = os
  .route({
    method: 'POST',
    path: '/createAccount',
    tags: ['Accounts'],
    summary: 'Create an account',
    description:
      'Creates an account under an account holder. An account holder can have [multiple accounts](https://docs.adyen.com/classic-platforms/account-holders-and-accounts#create-additional-accounts).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(CreateAccountRequestSchema)
  .output(CreateAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { CreateAccountHolderRequestSchema, CreateAccountHolderResponseSchema } from '../components'

export const postCreateAccountHolder = os
  .route({
    method: 'POST',
    path: '/createAccountHolder',
    tags: ['Account holders'],
    summary: 'Create an account holder',
    description:
      "Creates an account holder that [represents the sub-merchant's entity](https://docs.adyen.com/classic-platforms/account-structure#your-platform) in your platform. The details that you need to provide in the request depend on the sub-merchant's legal entity type. For more information, refer to [Account holder and accounts](https://docs.adyen.com/classic-platforms/account-holders-and-accounts#legal-entity-types).",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(CreateAccountHolderRequestSchema)
  .output(CreateAccountHolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

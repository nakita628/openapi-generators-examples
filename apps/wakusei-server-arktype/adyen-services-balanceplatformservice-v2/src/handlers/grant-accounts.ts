import { os } from '@orpc/server'
import { type } from 'arktype'
import { CapitalGrantAccountSchema } from '../components'

export const getGrantAccountsId = os
  .route({
    method: 'GET',
    path: '/grantAccounts/{id}',
    tags: ['Grant accounts'],
    summary: 'Get a grant account',
    description:
      'Returns the details of the [grant account](https://docs.adyen.com/platforms/capital#grant-account).',
    deprecated: true,
    successDescription: 'OK - the request has succeeded.',
  })
  .input(type({ id: type('string') }))
  .output(CapitalGrantAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

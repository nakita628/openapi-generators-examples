import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionListDomainNames = os
  .route({
    method: 'GET',
    path: '/#Action=ListDomainNames',
    description: 'Lists all search domains owned by an account.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ListDomainNames'"), Version: type("'2013-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListDomainNames = os
  .route({
    method: 'POST',
    path: '/#Action=ListDomainNames',
    description: 'Lists all search domains owned by an account.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ListDomainNames'"), Version: type("'2013-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

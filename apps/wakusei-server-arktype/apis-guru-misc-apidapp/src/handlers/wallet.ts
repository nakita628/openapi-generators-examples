import { os } from '@orpc/server'
import { type } from 'arktype'
import { EmptySchema } from '../components'

export const getWallet = os
  .route({
    method: 'GET',
    path: '/wallet',
    description: 'Get current account balance',
    successDescription: '200 response',
  })
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWallet = os
  .route({
    method: 'POST',
    path: '/wallet',
    description: 'Create personal wallet',
    successDescription: '200 response',
  })
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWalletAccount = os
  .route({ method: 'GET', path: '/wallet/account', successDescription: '200 response' })
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWalletAccount = os
  .route({ method: 'POST', path: '/wallet/account', successDescription: '200 response' })
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWalletAccountId = os
  .route({
    method: 'GET',
    path: '/wallet/account/{id}',
    description: 'Get account balance',
    successDescription: '200 response',
  })
  .input(type({ id: type('string') }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWalletAccountIdContract = os
  .route({
    method: 'POST',
    path: '/wallet/account/{id}/contract',
    successDescription: '200 response',
  })
  .input(type({ id: type('string') }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWalletAccountIdErc20 = os
  .route({ method: 'POST', path: '/wallet/account/{id}/erc20', successDescription: '200 response' })
  .input(type({ id: type('string') }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWalletAccountIdPay = os
  .route({
    method: 'POST',
    path: '/wallet/account/{id}/pay',
    description: 'Send payment from the account held within the wallet',
    successDescription: '200 response',
  })
  .input(type({ id: type('string') }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

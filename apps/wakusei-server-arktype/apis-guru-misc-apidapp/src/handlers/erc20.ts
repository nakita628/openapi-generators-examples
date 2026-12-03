import { os } from '@orpc/server'
import { type } from 'arktype'
import { EmptySchema } from '../components'

export const getErc20 = os
  .route({
    method: 'GET',
    path: '/erc20',
    description: 'Get token information such as name, total amount in circulation, etc',
    successDescription: '200 response',
  })
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postErc20 = os
  .route({ method: 'POST', path: '/erc20', successDescription: '200 response' })
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getErc20Address = os
  .route({
    method: 'GET',
    path: '/erc20/{address}',
    description: 'Get information amout token balance in the account',
    successDescription: '200 response',
  })
  .input(type({ address: type('string') }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postErc20Address = os
  .route({
    method: 'POST',
    path: '/erc20/{address}',
    description: 'Transfer tokens to another account',
    successDescription: '200 response',
  })
  .input(type({ address: type('string') }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

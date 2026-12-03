import { os } from '@orpc/server'
import { type } from 'arktype'
import { EmptySchema } from '../components'

export const postAccount = os
  .route({
    method: 'POST',
    path: '/account',
    description: 'Create new account',
    successDescription: '200 response',
  })
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountId = os
  .route({
    method: 'GET',
    path: '/account/{id}',
    description: 'Get account balance',
    successDescription: '200 response',
  })
  .input(type({ id: type('string') }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

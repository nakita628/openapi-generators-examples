import { os } from '@orpc/server'
import { type } from 'arktype'
import { EmptySchema } from '../components'

export const postContract = os
  .route({
    method: 'POST',
    path: '/contract',
    description: 'Create a new smart contract',
    successDescription: '200 response',
  })
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContractId = os
  .route({
    method: 'GET',
    path: '/contract/{id}',
    description: 'Get contract balance',
    successDescription: '200 response',
  })
  .input(type({ id: type('string') }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContractId = os
  .route({
    method: 'POST',
    path: '/contract/{id}',
    description: 'Call the contract',
    successDescription: '200 response',
  })
  .input(type({ id: type('string') }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

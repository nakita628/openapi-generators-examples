import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ id: v.string() }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContractId = os
  .route({
    method: 'POST',
    path: '/contract/{id}',
    description: 'Call the contract',
    successDescription: '200 response',
  })
  .input(v.object({ id: v.string() }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

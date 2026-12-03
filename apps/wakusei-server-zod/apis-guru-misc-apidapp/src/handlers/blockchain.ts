import { os } from '@orpc/server'
import * as z from 'zod'
import { EmptySchema } from '../components'

export const getBlockchain = os
  .route({
    method: 'GET',
    path: '/blockchain',
    description: 'Get a list of supported blockchains',
    successDescription: '200 response',
  })
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlockchainId = os
  .route({
    method: 'GET',
    path: '/blockchain/{id}',
    description: 'Get information about blockchain woth given id',
    successDescription: '200 response',
  })
  .input(z.object({ id: z.string() }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

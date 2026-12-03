import { os } from '@orpc/server'
import { type } from 'arktype'
import { GenericResponseSchema } from '../components'

export const getGetSubUserKeys = os
  .route({
    method: 'GET',
    path: '/getSubUserKeys',
    tags: ['Authentication'],
    summary: 'Get all Sub User Keys associated with your account.',
    description: 'Get a list of your issued SubUser API Keys. Includes active and revoked keys.',
    successDescription: 'Successful Response',
  })
  .input(type({ apiID: type('string'), apiKey: type('string') }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

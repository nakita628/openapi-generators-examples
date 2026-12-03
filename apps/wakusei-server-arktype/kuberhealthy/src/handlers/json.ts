import { os } from '@orpc/server'
import { type } from 'arktype'
import { StateSchema } from '../components'

export const getJson = os
  .route({
    method: 'GET',
    path: '/json',
    summary: 'Get current status of all checks',
    successDescription: 'Health status',
  })
  .input(type({ 'namespace?': type('string') }))
  .output(StateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringEndpointSchema } from '../components'

export const getRetreats = os
  .route({
    method: 'GET',
    path: '/retreats',
    tags: ['filters'],
    successDescription: 'return the different number of retreats count',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRetreatsRetreat = os
  .route({
    method: 'GET',
    path: '/retreats/{retreat}',
    tags: ['filters'],
    successDescription: 'Get the cards containing the specified retreat count',
  })
  .input(type({ retreat: type('string') }))
  .output(StringEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

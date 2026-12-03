import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringEndpointSchema } from '../components'

export const getRetreats = os
  .route({
    method: 'GET',
    path: '/retreats',
    tags: ['filters'],
    successDescription: 'return the different number of retreats count',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRetreatsRetreat = os
  .route({
    method: 'GET',
    path: '/retreats/{retreat}',
    tags: ['filters'],
    successDescription: 'Get the cards containing the specified retreat count',
  })
  .input(v.object({ retreat: v.string() }))
  .output(StringEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

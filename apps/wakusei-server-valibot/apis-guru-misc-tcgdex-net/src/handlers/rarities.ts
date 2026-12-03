import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringEndpointSchema } from '../components'

export const getRarities = os
  .route({
    method: 'GET',
    path: '/rarities',
    tags: ['filters'],
    successDescription: 'List cards rarities',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRaritiesRarity = os
  .route({
    method: 'GET',
    path: '/rarities/{rarity}',
    tags: ['filters'],
    successDescription: 'Get the cards containing the specified rarity',
  })
  .input(v.object({ rarity: v.string() }))
  .output(StringEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringEndpointSchema } from '../components'

export const getRarities = os
  .route({
    method: 'GET',
    path: '/rarities',
    tags: ['filters'],
    successDescription: 'List cards rarities',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRaritiesRarity = os
  .route({
    method: 'GET',
    path: '/rarities/{rarity}',
    tags: ['filters'],
    successDescription: 'Get the cards containing the specified rarity',
  })
  .input(type({ rarity: type('string') }))
  .output(StringEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

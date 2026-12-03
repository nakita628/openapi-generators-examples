import { os } from '@orpc/server'
import * as z from 'zod'
import { StringEndpointSchema } from '../components'

export const getRarities = os
  .route({
    method: 'GET',
    path: '/rarities',
    tags: ['filters'],
    successDescription: 'List cards rarities',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRaritiesRarity = os
  .route({
    method: 'GET',
    path: '/rarities/{rarity}',
    tags: ['filters'],
    successDescription: 'Get the cards containing the specified rarity',
  })
  .input(z.object({ rarity: z.string() }))
  .output(StringEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringEndpointSchema } from '../components'

export const getHp = os
  .route({
    method: 'GET',
    path: '/hp',
    tags: ['filters'],
    successDescription: 'List all different possibilities number of HP a card can have',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHpHp = os
  .route({
    method: 'GET',
    path: '/hp/{hp}',
    tags: ['filters'],
    successDescription: 'Get the Pokémon cards containing specified number of HP',
  })
  .input(type({ hp: type('string') }))
  .output(StringEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

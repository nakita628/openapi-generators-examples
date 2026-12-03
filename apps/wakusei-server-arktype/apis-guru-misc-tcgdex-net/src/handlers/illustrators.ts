import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringEndpointSchema } from '../components'

export const getIllustrators = os
  .route({
    method: 'GET',
    path: '/illustrators',
    tags: ['filters'],
    successDescription: 'Get all the Pokémon cards illustrators',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIllustratorsIllustrator = os
  .route({
    method: 'GET',
    path: '/illustrators/{illustrator}',
    tags: ['filters'],
    successDescription: 'Get the cards containing the specified illustrator',
  })
  .input(type({ illustrator: type('string') }))
  .output(StringEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

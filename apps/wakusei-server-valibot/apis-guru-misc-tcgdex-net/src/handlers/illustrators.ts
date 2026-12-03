import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringEndpointSchema } from '../components'

export const getIllustrators = os
  .route({
    method: 'GET',
    path: '/illustrators',
    tags: ['filters'],
    successDescription: 'Get all the Pokémon cards illustrators',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIllustratorsIllustrator = os
  .route({
    method: 'GET',
    path: '/illustrators/{illustrator}',
    tags: ['filters'],
    successDescription: 'Get the cards containing the specified illustrator',
  })
  .input(v.object({ illustrator: v.string() }))
  .output(StringEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

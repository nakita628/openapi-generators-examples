import { os } from '@orpc/server'
import { JWKSSchema } from '../components'

export const getJwks = os
  .route({
    method: 'GET',
    path: '/jwks',
    tags: ['JWKS'],
    summary: 'Retrieve the JSON Web Key Set of the instance',
    description: 'Retrieve the JSON Web Key Set of the instance',
    successDescription: 'Get the JSON Web Key Set',
  })
  .output(JWKSSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

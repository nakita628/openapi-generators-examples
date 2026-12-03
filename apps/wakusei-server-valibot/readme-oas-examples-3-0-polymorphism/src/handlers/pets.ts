import { os } from '@orpc/server'
import * as v from 'valibot'
import { CatSchema, DogSchema } from '../components'

export const patchPets = os
  .route({
    method: 'PATCH',
    path: '/pets',
    summary: 'oneOf request with a nested allOf',
    successDescription: 'Updated',
  })
  .input(
    v.union([
      v.intersect([CatSchema, v.object({ pet_type: v.literal('Cat') })]),
      v.intersect([DogSchema, v.object({ pet_type: v.literal('Dog') })]),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

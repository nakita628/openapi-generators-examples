import { os } from '@orpc/server'
import { type } from 'arktype'
import { CatSchema, DogSchema, Object1Schema, Object2Schema } from '../components'

export const patchNestedOneOfObjectWithNestedOneOf = os
  .route({
    method: 'PATCH',
    path: '/nested-one-of-object-with-nested-one-of',
    summary: 'oneOf request with a nested oneOf, and embedded discriminator',
  })
  .input(
    type({
      'config?': type(type(Object1Schema).or(Object2Schema)).or(type(CatSchema).or(DogSchema)),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

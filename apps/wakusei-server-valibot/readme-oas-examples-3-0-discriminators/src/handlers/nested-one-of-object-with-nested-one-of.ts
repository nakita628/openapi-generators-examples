import { os } from '@orpc/server'
import * as v from 'valibot'
import { CatSchema, DogSchema, Object1Schema, Object2Schema } from '../components'

export const patchNestedOneOfObjectWithNestedOneOf = os
  .route({
    method: 'PATCH',
    path: '/nested-one-of-object-with-nested-one-of',
    summary: 'oneOf request with a nested oneOf, and embedded discriminator',
  })
  .input(
    v.partial(
      v.strictObject({
        config: v.union([Object1Schema, Object2Schema, v.union([CatSchema, DogSchema])]),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import { CatSchema, DogSchema, Object1Schema, Object2Schema } from '../components'

export const patchNestedOneOfObjectWithNestedOneOf = os
  .route({
    method: 'PATCH',
    path: '/nested-one-of-object-with-nested-one-of',
    summary: 'oneOf request with a nested oneOf, and embedded discriminator',
  })
  .input(
    z.strictObject({
      config: z.xor([Object1Schema, Object2Schema, z.xor([CatSchema, DogSchema])]).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
import { CatSchema, DogSchema } from '../components'

export const patchEmbeddedDiscriminator = os
  .route({
    method: 'PATCH',
    path: '/embedded-discriminator',
    summary: 'oneOf request with a nested allOf and embedded discriminator',
    description:
      'This operation contains a request schema of a `oneOf` that itself contains an `allOf` with a discriminator for the afformentioned `allOf`. This is considered an embedded discriminator.',
    successDescription: 'Updated',
  })
  .input(v.union([CatSchema, DogSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
import { CatNoDiscSchema, DogNoDiscSchema } from '../components'

export const patchOneofAllofTopLevelDisc = os
  .route({
    method: 'PATCH',
    path: '/oneof-allof-top-level-disc',
    summary: 'oneOf request with a nested allOf and top level discriminator',
    description:
      'This operation has a `oneOf`, with a discriminator, but its `oneOf` contents contain an `allOf` where that discriminator `propertyName` is in reference to.',
    successDescription: 'Updated',
  })
  .input(
    v.union([
      v.intersect([CatNoDiscSchema, v.object({ pet_type: v.literal('CatNoDisc') })]),
      v.intersect([DogNoDiscSchema, v.object({ pet_type: v.literal('DogNoDisc') })]),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

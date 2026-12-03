import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.xor([
      z.intersection(CatNoDiscSchema, z.object({ pet_type: z.literal('CatNoDisc') })),
      z.intersection(DogNoDiscSchema, z.object({ pet_type: z.literal('DogNoDisc') })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

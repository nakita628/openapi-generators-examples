import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(type(CatNoDiscSchema).and({ pet_type: "'CatNoDisc'" })).or(
      type(DogNoDiscSchema).and({ pet_type: "'DogNoDisc'" }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

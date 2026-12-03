import { os } from '@orpc/server'
import { type } from 'arktype'
import { CatSchema, DogSchema } from '../components'

export const patchPets = os
  .route({
    method: 'PATCH',
    path: '/pets',
    summary: 'oneOf request with a nested allOf',
    successDescription: 'Updated',
  })
  .input(
    type(type(CatSchema).and({ pet_type: "'Cat'" })).or(type(DogSchema).and({ pet_type: "'Dog'" })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

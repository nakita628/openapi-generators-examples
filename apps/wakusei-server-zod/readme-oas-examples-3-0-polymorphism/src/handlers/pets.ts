import { os } from '@orpc/server'
import * as z from 'zod'
import { CatSchema, DogSchema } from '../components'

export const patchPets = os
  .route({
    method: 'PATCH',
    path: '/pets',
    summary: 'oneOf request with a nested allOf',
    successDescription: 'Updated',
  })
  .input(
    z.xor([
      z.intersection(CatSchema, z.object({ pet_type: z.literal('Cat') })),
      z.intersection(DogSchema, z.object({ pet_type: z.literal('Dog') })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

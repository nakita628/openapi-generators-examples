import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CatSchema, DogSchema } from '../components'

const t = initTRPC.create()

export const petsRouter = t.router({
  patchPets: t.procedure
    .input(
      z.xor([
        z.intersection(CatSchema, z.object({ pet_type: z.literal('Cat') })),
        z.intersection(DogSchema, z.object({ pet_type: z.literal('Dog') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

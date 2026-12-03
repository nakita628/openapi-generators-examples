import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CatSchema, DogSchema } from '../components'

const t = initTRPC.create()

export const petsRouter = t.router({
  patchPets: t.procedure
    .input(
      v.union([
        v.intersect([CatSchema, v.object({ pet_type: v.literal('Cat') })]),
        v.intersect([DogSchema, v.object({ pet_type: v.literal('Dog') })]),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

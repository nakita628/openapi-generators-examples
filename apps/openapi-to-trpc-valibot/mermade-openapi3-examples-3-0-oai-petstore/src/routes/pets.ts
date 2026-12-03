import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PetsSchema } from '../components'

const t = initTRPC.create()

export const petsRouter = t.router({
  getPets: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(PetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPets: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPetsPetId: t.procedure
    .input(v.object({ petId: v.string() }))
    .output(PetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

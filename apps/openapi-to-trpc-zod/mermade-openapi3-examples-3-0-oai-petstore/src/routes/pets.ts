import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PetsSchema } from '../components'

const t = initTRPC.create()

export const petsRouter = t.router({
  getPets: t.procedure
    .input(z.object({ limit: z.int32().exactOptional() }))
    .output(PetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPets: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPetsPetId: t.procedure
    .input(z.object({ petId: z.string() }))
    .output(PetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

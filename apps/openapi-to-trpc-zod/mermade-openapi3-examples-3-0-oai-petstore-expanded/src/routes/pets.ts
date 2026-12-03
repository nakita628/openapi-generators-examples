import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NewPetSchema, PetSchema } from '../components'

const t = initTRPC.create()

export const petsRouter = t.router({
  getPets: t.procedure
    .input(
      z.object({ tags: z.array(z.string()).exactOptional(), limit: z.int32().exactOptional() }),
    )
    .output(z.array(PetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPets: t.procedure
    .input(NewPetSchema)
    .output(PetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPetsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(PetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePetsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

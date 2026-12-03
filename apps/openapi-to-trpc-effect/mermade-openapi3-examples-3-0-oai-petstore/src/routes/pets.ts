import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PetsSchema } from '../components'

const t = initTRPC.create()

export const petsRouter = t.router({
  getPets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPets: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPetsPetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ petId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

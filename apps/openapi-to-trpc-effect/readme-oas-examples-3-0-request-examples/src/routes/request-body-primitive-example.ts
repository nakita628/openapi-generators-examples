import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PetSchema, PetsSchema } from '../components'

const t = initTRPC.create()

export const requestBodyPrimitiveExampleRouter = t.router({
  putRequestBodyPrimitiveExample: t.procedure
    .input(Schema.toStandardSchemaV1(PetsSchema))
    .output(Schema.toStandardSchemaV1(PetsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestBodyPrimitiveExample: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.String))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRequestBodyPrimitiveExample: t.procedure
    .input(Schema.toStandardSchemaV1(PetSchema))
    .output(Schema.toStandardSchemaV1(PetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

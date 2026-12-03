import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PetSchema, PetsSchema } from '../components'

const t = initTRPC.create()

export const requestBodyPrimitiveExampleRouter = t.router({
  putRequestBodyPrimitiveExample: t.procedure
    .input(PetsSchema)
    .output(PetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestBodyPrimitiveExample: t.procedure
    .input(z.string())
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRequestBodyPrimitiveExample: t.procedure
    .input(PetSchema)
    .output(PetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

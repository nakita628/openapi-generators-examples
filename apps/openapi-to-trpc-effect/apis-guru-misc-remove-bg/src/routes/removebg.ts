import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RemoveBgJsonResponseSchema, RemoveBgJsonSchema } from '../components'

const t = initTRPC.create()

export const removebgRouter = t.router({
  postRemovebg: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveBgJsonSchema))
    .output(Schema.toStandardSchemaV1(RemoveBgJsonResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

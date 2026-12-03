import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenerateRequestSchema, GenerateResponseSchema } from '../components'

const t = initTRPC.create()

export const generateRouter = t.router({
  postGenerate: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateRequestSchema))
    .output(Schema.toStandardSchemaV1(GenerateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

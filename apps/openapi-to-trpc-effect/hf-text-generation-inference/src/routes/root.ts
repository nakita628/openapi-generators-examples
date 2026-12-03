import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CompatGenerateRequestSchema, GenerateResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  post: t.procedure
    .input(Schema.toStandardSchemaV1(CompatGenerateRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(GenerateResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

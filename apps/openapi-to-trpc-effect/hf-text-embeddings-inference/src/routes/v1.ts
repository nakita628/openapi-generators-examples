import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OpenAICompatRequestSchema, OpenAICompatResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Embeddings: t.procedure
    .input(Schema.toStandardSchemaV1(OpenAICompatRequestSchema))
    .output(Schema.toStandardSchemaV1(OpenAICompatResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmbedRequestSchema, EmbedResponseSchema } from '../components'

const t = initTRPC.create()

export const embedRouter = t.router({
  postEmbed: t.procedure
    .input(Schema.toStandardSchemaV1(EmbedRequestSchema))
    .output(Schema.toStandardSchemaV1(EmbedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmbedAllRequestSchema, EmbedAllResponseSchema } from '../components'

const t = initTRPC.create()

export const embedAllRouter = t.router({
  postEmbedAll: t.procedure
    .input(Schema.toStandardSchemaV1(EmbedAllRequestSchema))
    .output(Schema.toStandardSchemaV1(EmbedAllResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

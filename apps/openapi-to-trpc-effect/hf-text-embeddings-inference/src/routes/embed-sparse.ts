import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmbedSparseRequestSchema, EmbedSparseResponseSchema } from '../components'

const t = initTRPC.create()

export const embedSparseRouter = t.router({
  postEmbedSparse: t.procedure
    .input(Schema.toStandardSchemaV1(EmbedSparseRequestSchema))
    .output(Schema.toStandardSchemaV1(EmbedSparseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

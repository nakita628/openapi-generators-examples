import { initTRPC, TRPCError } from '@trpc/server'
import { EmbedSparseRequestSchema, EmbedSparseResponseSchema } from '../components'

const t = initTRPC.create()

export const embedSparseRouter = t.router({
  postEmbedSparse: t.procedure
    .input(EmbedSparseRequestSchema)
    .output(EmbedSparseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

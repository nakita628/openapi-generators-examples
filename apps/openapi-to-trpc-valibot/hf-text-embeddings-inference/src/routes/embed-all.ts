import { initTRPC, TRPCError } from '@trpc/server'
import { EmbedAllRequestSchema, EmbedAllResponseSchema } from '../components'

const t = initTRPC.create()

export const embedAllRouter = t.router({
  postEmbedAll: t.procedure
    .input(EmbedAllRequestSchema)
    .output(EmbedAllResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

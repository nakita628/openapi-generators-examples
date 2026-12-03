import { initTRPC, TRPCError } from '@trpc/server'
import { EmbedRequestSchema, EmbedResponseSchema } from '../components'

const t = initTRPC.create()

export const embedRouter = t.router({
  postEmbed: t.procedure
    .input(EmbedRequestSchema)
    .output(EmbedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

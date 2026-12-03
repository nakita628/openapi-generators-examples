import { initTRPC, TRPCError } from '@trpc/server'
import { DecodeRequestSchema, DecodeResponseSchema } from '../components'

const t = initTRPC.create()

export const decodeRouter = t.router({
  postDecode: t.procedure
    .input(DecodeRequestSchema)
    .output(DecodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

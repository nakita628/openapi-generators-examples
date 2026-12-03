import { initTRPC, TRPCError } from '@trpc/server'
import { ContentsRequestSchema, ContentsResponseSchema } from '../components'

const t = initTRPC.create()

export const contentsRouter = t.router({
  postContents: t.procedure
    .input(ContentsRequestSchema)
    .output(ContentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

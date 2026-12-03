import { initTRPC, TRPCError } from '@trpc/server'
import { TranslateRequestSchema, TranslateResponseSchema } from '../components'

const t = initTRPC.create()

export const translateRouter = t.router({
  postTranslate: t.procedure
    .input(TranslateRequestSchema)
    .output(TranslateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

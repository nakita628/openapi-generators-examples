import { initTRPC, TRPCError } from '@trpc/server'
import { TranslateTextRequestSchema, TranslateTextResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701TranslateTextRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701TranslateText: t.procedure
    .input(TranslateTextRequestSchema)
    .output(TranslateTextResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

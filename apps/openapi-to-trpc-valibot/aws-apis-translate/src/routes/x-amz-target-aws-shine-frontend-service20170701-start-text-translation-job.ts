import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartTextTranslationJobRequestSchema,
  StartTextTranslationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701StartTextTranslationJobRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701StartTextTranslationJob: t.procedure
    .input(StartTextTranslationJobRequestSchema)
    .output(StartTextTranslationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

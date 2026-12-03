import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchDetectDominantLanguageRequestSchema,
  BatchDetectDominantLanguageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127BatchDetectDominantLanguageRouter = t.router({
  postXAmzTargetComprehend20171127BatchDetectDominantLanguage: t.procedure
    .input(BatchDetectDominantLanguageRequestSchema)
    .output(BatchDetectDominantLanguageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

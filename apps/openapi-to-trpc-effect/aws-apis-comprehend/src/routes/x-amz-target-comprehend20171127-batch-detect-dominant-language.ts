import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchDetectDominantLanguageRequestSchema,
  BatchDetectDominantLanguageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127BatchDetectDominantLanguageRouter = t.router({
  postXAmzTargetComprehend20171127BatchDetectDominantLanguage: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDetectDominantLanguageRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchDetectDominantLanguageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

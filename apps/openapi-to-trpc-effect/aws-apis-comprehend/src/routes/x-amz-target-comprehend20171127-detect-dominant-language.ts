import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DetectDominantLanguageRequestSchema,
  DetectDominantLanguageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DetectDominantLanguageRouter = t.router({
  postXAmzTargetComprehend20171127DetectDominantLanguage: t.procedure
    .input(Schema.toStandardSchemaV1(DetectDominantLanguageRequestSchema))
    .output(Schema.toStandardSchemaV1(DetectDominantLanguageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

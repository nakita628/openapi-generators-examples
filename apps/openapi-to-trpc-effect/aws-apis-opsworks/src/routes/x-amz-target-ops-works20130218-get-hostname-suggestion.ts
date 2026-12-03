import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetHostnameSuggestionRequestSchema,
  GetHostnameSuggestionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218GetHostnameSuggestionRouter = t.router({
  postXAmzTargetOpsWorks20130218GetHostnameSuggestion: t.procedure
    .input(Schema.toStandardSchemaV1(GetHostnameSuggestionRequestSchema))
    .output(Schema.toStandardSchemaV1(GetHostnameSuggestionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

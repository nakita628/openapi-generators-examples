import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartTextTranslationJobRequestSchema,
  StartTextTranslationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701StartTextTranslationJobRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701StartTextTranslationJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartTextTranslationJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartTextTranslationJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

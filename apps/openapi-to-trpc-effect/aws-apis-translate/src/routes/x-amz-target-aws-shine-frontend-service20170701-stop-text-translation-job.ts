import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopTextTranslationJobRequestSchema,
  StopTextTranslationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701StopTextTranslationJobRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701StopTextTranslationJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopTextTranslationJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StopTextTranslationJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

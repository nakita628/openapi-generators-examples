import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartContentModerationRequestSchema,
  StartContentModerationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartContentModerationRouter = t.router({
  postXAmzTargetRekognitionServiceStartContentModeration: t.procedure
    .input(Schema.toStandardSchemaV1(StartContentModerationRequestSchema))
    .output(Schema.toStandardSchemaV1(StartContentModerationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

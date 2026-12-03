import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EnableApplicationLayerAutomaticResponseRequestSchema,
  EnableApplicationLayerAutomaticResponseResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponseRouter = t.router({
  postXAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponse: t.procedure
    .input(Schema.toStandardSchemaV1(EnableApplicationLayerAutomaticResponseRequestSchema))
    .output(Schema.toStandardSchemaV1(EnableApplicationLayerAutomaticResponseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

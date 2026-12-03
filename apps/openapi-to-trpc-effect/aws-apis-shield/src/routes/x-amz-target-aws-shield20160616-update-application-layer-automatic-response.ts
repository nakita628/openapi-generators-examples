import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateApplicationLayerAutomaticResponseRequestSchema,
  UpdateApplicationLayerAutomaticResponseResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponseRouter = t.router({
  postXAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponse: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateApplicationLayerAutomaticResponseRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateApplicationLayerAutomaticResponseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

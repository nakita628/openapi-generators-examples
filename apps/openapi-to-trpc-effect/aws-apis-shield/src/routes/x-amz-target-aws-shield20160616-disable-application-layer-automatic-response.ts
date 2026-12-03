import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisableApplicationLayerAutomaticResponseRequestSchema,
  DisableApplicationLayerAutomaticResponseResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponseRouter = t.router({
  postXAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponse: t.procedure
    .input(Schema.toStandardSchemaV1(DisableApplicationLayerAutomaticResponseRequestSchema))
    .output(Schema.toStandardSchemaV1(DisableApplicationLayerAutomaticResponseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

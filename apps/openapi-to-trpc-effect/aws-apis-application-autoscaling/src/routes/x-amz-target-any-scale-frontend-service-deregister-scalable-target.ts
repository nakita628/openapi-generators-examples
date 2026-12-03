import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeregisterScalableTargetRequestSchema,
  DeregisterScalableTargetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleFrontendServiceDeregisterScalableTargetRouter = t.router({
  postXAmzTargetAnyScaleFrontendServiceDeregisterScalableTarget: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterScalableTargetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeregisterScalableTargetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

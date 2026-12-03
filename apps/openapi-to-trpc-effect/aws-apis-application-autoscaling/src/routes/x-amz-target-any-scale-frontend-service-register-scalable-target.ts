import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RegisterScalableTargetRequestSchema,
  RegisterScalableTargetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleFrontendServiceRegisterScalableTargetRouter = t.router({
  postXAmzTargetAnyScaleFrontendServiceRegisterScalableTarget: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterScalableTargetRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterScalableTargetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

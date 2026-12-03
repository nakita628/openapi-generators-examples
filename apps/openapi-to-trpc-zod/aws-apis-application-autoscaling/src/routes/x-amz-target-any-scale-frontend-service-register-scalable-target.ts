import { initTRPC, TRPCError } from '@trpc/server'
import {
  RegisterScalableTargetRequestSchema,
  RegisterScalableTargetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleFrontendServiceRegisterScalableTargetRouter = t.router({
  postXAmzTargetAnyScaleFrontendServiceRegisterScalableTarget: t.procedure
    .input(RegisterScalableTargetRequestSchema)
    .output(RegisterScalableTargetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

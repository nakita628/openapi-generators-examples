import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeregisterScalableTargetRequestSchema,
  DeregisterScalableTargetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleFrontendServiceDeregisterScalableTargetRouter = t.router({
  postXAmzTargetAnyScaleFrontendServiceDeregisterScalableTarget: t.procedure
    .input(DeregisterScalableTargetRequestSchema)
    .output(DeregisterScalableTargetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

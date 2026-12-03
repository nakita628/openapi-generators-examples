import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateApplicationLayerAutomaticResponseRequestSchema,
  UpdateApplicationLayerAutomaticResponseResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponseRouter = t.router({
  postXAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponse: t.procedure
    .input(UpdateApplicationLayerAutomaticResponseRequestSchema)
    .output(UpdateApplicationLayerAutomaticResponseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

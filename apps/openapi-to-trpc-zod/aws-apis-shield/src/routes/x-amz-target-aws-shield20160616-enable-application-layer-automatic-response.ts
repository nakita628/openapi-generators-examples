import { initTRPC, TRPCError } from '@trpc/server'
import {
  EnableApplicationLayerAutomaticResponseRequestSchema,
  EnableApplicationLayerAutomaticResponseResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponseRouter = t.router({
  postXAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponse: t.procedure
    .input(EnableApplicationLayerAutomaticResponseRequestSchema)
    .output(EnableApplicationLayerAutomaticResponseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

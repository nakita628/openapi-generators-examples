import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateAuthEventFeedbackRequestSchema,
  UpdateAuthEventFeedbackResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedbackRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedback: t.procedure
    .input(UpdateAuthEventFeedbackRequestSchema)
    .output(UpdateAuthEventFeedbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

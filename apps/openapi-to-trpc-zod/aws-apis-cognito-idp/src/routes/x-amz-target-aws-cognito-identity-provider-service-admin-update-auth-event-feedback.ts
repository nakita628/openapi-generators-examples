import { initTRPC, TRPCError } from '@trpc/server'
import {
  AdminUpdateAuthEventFeedbackRequestSchema,
  AdminUpdateAuthEventFeedbackResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedbackRouter =
  t.router({
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedback: t.procedure
      .input(AdminUpdateAuthEventFeedbackRequestSchema)
      .output(AdminUpdateAuthEventFeedbackResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

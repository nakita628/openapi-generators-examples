import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateAuthEventFeedbackRequestSchema,
  UpdateAuthEventFeedbackResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedbackRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedback: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAuthEventFeedbackRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateAuthEventFeedbackResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AdminUpdateAuthEventFeedbackRequestSchema,
  AdminUpdateAuthEventFeedbackResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedbackRouter =
  t.router({
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedback: t.procedure
      .input(Schema.toStandardSchemaV1(AdminUpdateAuthEventFeedbackRequestSchema))
      .output(Schema.toStandardSchemaV1(AdminUpdateAuthEventFeedbackResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

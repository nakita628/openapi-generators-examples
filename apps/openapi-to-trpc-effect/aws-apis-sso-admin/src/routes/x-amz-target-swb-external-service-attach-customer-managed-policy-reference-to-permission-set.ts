import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema,
  AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSetRouter =
  t.router({
    postXAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSet: t.procedure
      .input(
        Schema.toStandardSchemaV1(AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema),
      )
      .output(
        Schema.toStandardSchemaV1(
          AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema,
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema,
  DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSetRouter =
  t.router({
    postXAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSet:
      t.procedure
        .input(
          Schema.toStandardSchemaV1(
            DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema,
          ),
        )
        .output(
          Schema.toStandardSchemaV1(
            DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema,
          ),
        )
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })

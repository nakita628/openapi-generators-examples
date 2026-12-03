import { initTRPC, TRPCError } from '@trpc/server'
import {
  DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema,
  DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSetRouter =
  t.router({
    postXAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSet:
      t.procedure
        .input(DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema)
        .output(DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })

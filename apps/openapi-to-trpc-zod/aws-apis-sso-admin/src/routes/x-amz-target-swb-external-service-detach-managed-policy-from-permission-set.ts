import { initTRPC, TRPCError } from '@trpc/server'
import {
  DetachManagedPolicyFromPermissionSetRequestSchema,
  DetachManagedPolicyFromPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSet: t.procedure
    .input(DetachManagedPolicyFromPermissionSetRequestSchema)
    .output(DetachManagedPolicyFromPermissionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

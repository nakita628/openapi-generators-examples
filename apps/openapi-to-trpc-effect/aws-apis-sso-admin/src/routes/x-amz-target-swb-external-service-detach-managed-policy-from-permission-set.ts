import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DetachManagedPolicyFromPermissionSetRequestSchema,
  DetachManagedPolicyFromPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSet: t.procedure
    .input(Schema.toStandardSchemaV1(DetachManagedPolicyFromPermissionSetRequestSchema))
    .output(Schema.toStandardSchemaV1(DetachManagedPolicyFromPermissionSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

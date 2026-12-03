import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AttachManagedPolicyToPermissionSetRequestSchema,
  AttachManagedPolicyToPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSet: t.procedure
    .input(Schema.toStandardSchemaV1(AttachManagedPolicyToPermissionSetRequestSchema))
    .output(Schema.toStandardSchemaV1(AttachManagedPolicyToPermissionSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

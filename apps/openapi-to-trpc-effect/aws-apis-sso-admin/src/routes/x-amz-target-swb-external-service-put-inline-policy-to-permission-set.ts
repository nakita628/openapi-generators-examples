import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutInlinePolicyToPermissionSetRequestSchema,
  PutInlinePolicyToPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServicePutInlinePolicyToPermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServicePutInlinePolicyToPermissionSet: t.procedure
    .input(Schema.toStandardSchemaV1(PutInlinePolicyToPermissionSetRequestSchema))
    .output(Schema.toStandardSchemaV1(PutInlinePolicyToPermissionSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

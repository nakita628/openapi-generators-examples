import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetInlinePolicyForPermissionSetRequestSchema,
  GetInlinePolicyForPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSet: t.procedure
    .input(Schema.toStandardSchemaV1(GetInlinePolicyForPermissionSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetInlinePolicyForPermissionSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

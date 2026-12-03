import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteInlinePolicyFromPermissionSetRequestSchema,
  DeleteInlinePolicyFromPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSet: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteInlinePolicyFromPermissionSetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteInlinePolicyFromPermissionSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

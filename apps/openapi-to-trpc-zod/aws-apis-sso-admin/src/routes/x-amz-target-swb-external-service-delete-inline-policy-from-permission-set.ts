import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteInlinePolicyFromPermissionSetRequestSchema,
  DeleteInlinePolicyFromPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSet: t.procedure
    .input(DeleteInlinePolicyFromPermissionSetRequestSchema)
    .output(DeleteInlinePolicyFromPermissionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

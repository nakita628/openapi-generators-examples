import { initTRPC, TRPCError } from '@trpc/server'
import {
  ProvisionPermissionSetRequestSchema,
  ProvisionPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceProvisionPermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceProvisionPermissionSet: t.procedure
    .input(ProvisionPermissionSetRequestSchema)
    .output(ProvisionPermissionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

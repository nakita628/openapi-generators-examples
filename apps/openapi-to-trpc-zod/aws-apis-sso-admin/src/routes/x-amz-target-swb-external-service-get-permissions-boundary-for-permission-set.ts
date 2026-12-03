import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetPermissionsBoundaryForPermissionSetRequestSchema,
  GetPermissionsBoundaryForPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSet: t.procedure
    .input(GetPermissionsBoundaryForPermissionSetRequestSchema)
    .output(GetPermissionsBoundaryForPermissionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

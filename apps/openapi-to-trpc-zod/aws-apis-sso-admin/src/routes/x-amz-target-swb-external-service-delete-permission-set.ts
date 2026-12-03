import { initTRPC, TRPCError } from '@trpc/server'
import { DeletePermissionSetRequestSchema, DeletePermissionSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDeletePermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceDeletePermissionSet: t.procedure
    .input(DeletePermissionSetRequestSchema)
    .output(DeletePermissionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

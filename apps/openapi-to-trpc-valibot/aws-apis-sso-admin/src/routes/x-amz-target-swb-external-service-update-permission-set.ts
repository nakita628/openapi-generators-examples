import { initTRPC, TRPCError } from '@trpc/server'
import { UpdatePermissionSetRequestSchema, UpdatePermissionSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceUpdatePermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceUpdatePermissionSet: t.procedure
    .input(UpdatePermissionSetRequestSchema)
    .output(UpdatePermissionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { CreatePermissionSetRequestSchema, CreatePermissionSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceCreatePermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceCreatePermissionSet: t.procedure
    .input(CreatePermissionSetRequestSchema)
    .output(CreatePermissionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

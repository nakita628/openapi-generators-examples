import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateImpersonationRoleRequestSchema,
  UpdateImpersonationRoleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceUpdateImpersonationRoleRouter = t.router({
  postXAmzTargetWorkMailServiceUpdateImpersonationRole: t.procedure
    .input(UpdateImpersonationRoleRequestSchema)
    .output(UpdateImpersonationRoleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

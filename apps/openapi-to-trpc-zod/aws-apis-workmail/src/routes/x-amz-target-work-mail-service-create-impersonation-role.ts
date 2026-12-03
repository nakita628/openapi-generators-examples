import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateImpersonationRoleRequestSchema,
  CreateImpersonationRoleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceCreateImpersonationRoleRouter = t.router({
  postXAmzTargetWorkMailServiceCreateImpersonationRole: t.procedure
    .input(CreateImpersonationRoleRequestSchema)
    .output(CreateImpersonationRoleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

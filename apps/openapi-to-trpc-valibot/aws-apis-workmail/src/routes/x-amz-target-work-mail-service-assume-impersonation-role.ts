import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssumeImpersonationRoleRequestSchema,
  AssumeImpersonationRoleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceAssumeImpersonationRoleRouter = t.router({
  postXAmzTargetWorkMailServiceAssumeImpersonationRole: t.procedure
    .input(AssumeImpersonationRoleRequestSchema)
    .output(AssumeImpersonationRoleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

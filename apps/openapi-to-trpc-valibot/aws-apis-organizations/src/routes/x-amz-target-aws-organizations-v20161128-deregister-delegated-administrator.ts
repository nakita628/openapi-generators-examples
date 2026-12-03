import { initTRPC, TRPCError } from '@trpc/server'
import { DeregisterDelegatedAdministratorRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministratorRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministrator: t.procedure
    .input(DeregisterDelegatedAdministratorRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

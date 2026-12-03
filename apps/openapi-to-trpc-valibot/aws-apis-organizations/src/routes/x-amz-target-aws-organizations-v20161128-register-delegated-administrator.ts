import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterDelegatedAdministratorRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministratorRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministrator: t.procedure
    .input(RegisterDelegatedAdministratorRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

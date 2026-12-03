import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeregisterDelegatedAdministratorRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministratorRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministrator: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterDelegatedAdministratorRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

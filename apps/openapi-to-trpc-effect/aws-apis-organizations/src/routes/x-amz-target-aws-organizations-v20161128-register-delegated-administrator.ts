import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterDelegatedAdministratorRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministratorRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministrator: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterDelegatedAdministratorRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

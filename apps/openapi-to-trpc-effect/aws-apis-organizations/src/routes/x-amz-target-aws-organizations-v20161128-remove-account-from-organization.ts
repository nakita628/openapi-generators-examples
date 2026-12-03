import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RemoveAccountFromOrganizationRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganizationRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganization: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveAccountFromOrganizationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

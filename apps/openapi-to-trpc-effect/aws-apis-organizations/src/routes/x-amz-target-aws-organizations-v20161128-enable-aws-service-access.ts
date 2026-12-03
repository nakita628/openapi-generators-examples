import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnableAWSServiceAccessRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128EnableAWSServiceAccessRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128EnableAWSServiceAccess: t.procedure
    .input(Schema.toStandardSchemaV1(EnableAWSServiceAccessRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

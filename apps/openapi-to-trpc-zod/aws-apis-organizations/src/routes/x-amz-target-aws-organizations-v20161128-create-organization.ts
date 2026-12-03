import { initTRPC, TRPCError } from '@trpc/server'
import { CreateOrganizationRequestSchema, CreateOrganizationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128CreateOrganizationRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128CreateOrganization: t.procedure
    .input(CreateOrganizationRequestSchema)
    .output(CreateOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

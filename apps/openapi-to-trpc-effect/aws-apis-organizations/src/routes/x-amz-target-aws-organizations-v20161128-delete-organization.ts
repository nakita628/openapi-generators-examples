import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DeleteOrganizationRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DeleteOrganization: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

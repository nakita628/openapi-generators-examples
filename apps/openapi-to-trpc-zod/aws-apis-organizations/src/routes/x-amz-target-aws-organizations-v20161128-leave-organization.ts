import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128LeaveOrganizationRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128LeaveOrganization: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

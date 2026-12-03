import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DeleteResourcePolicyRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DeleteResourcePolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804EnableHealthServiceAccessForOrganizationRouter = t.router({
  postXAmzTargetAWSHealth20160804EnableHealthServiceAccessForOrganization: t.procedure.mutation(
    () => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    },
  ),
})

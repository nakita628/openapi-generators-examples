import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteOrganizationRequestSchema, DeleteOrganizationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteOrganizationRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteOrganization: t.procedure
    .input(DeleteOrganizationRequestSchema)
    .output(DeleteOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

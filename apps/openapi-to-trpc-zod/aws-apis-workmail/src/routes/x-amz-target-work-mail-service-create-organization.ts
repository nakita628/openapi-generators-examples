import { initTRPC, TRPCError } from '@trpc/server'
import { CreateOrganizationRequestSchema, CreateOrganizationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceCreateOrganizationRouter = t.router({
  postXAmzTargetWorkMailServiceCreateOrganization: t.procedure
    .input(CreateOrganizationRequestSchema)
    .output(CreateOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { PutPrincipalMappingRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServicePutPrincipalMappingRouter = t.router({
  postXAmzTargetAWSKendraFrontendServicePutPrincipalMapping: t.procedure
    .input(PutPrincipalMappingRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

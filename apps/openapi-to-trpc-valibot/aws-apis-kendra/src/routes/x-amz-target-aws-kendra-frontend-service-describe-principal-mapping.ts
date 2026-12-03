import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribePrincipalMappingRequestSchema,
  DescribePrincipalMappingResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDescribePrincipalMappingRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDescribePrincipalMapping: t.procedure
    .input(DescribePrincipalMappingRequestSchema)
    .output(DescribePrincipalMappingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

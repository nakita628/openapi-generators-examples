import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribePrincipalMappingRequestSchema,
  DescribePrincipalMappingResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDescribePrincipalMappingRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDescribePrincipalMapping: t.procedure
    .input(Schema.toStandardSchemaV1(DescribePrincipalMappingRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribePrincipalMappingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

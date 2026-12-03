import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutPrincipalMappingRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServicePutPrincipalMappingRouter = t.router({
  postXAmzTargetAWSKendraFrontendServicePutPrincipalMapping: t.procedure
    .input(Schema.toStandardSchemaV1(PutPrincipalMappingRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

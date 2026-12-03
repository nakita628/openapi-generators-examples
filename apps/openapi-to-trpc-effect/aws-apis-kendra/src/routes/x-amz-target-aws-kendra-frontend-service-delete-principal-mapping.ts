import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePrincipalMappingRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDeletePrincipalMappingRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDeletePrincipalMapping: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePrincipalMappingRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

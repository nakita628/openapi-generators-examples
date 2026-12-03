import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartUserImportJobRequestSchema, StartUserImportJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJobRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartUserImportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartUserImportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

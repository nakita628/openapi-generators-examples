import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopUserImportJobRequestSchema, StopUserImportJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJobRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopUserImportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StopUserImportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

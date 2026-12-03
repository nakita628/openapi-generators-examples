import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateUserImportJobRequestSchema, CreateUserImportJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJobRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUserImportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateUserImportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

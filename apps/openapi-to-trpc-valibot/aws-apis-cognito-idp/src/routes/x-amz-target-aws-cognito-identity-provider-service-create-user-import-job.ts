import { initTRPC, TRPCError } from '@trpc/server'
import { CreateUserImportJobRequestSchema, CreateUserImportJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJobRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJob: t.procedure
    .input(CreateUserImportJobRequestSchema)
    .output(CreateUserImportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListUserImportJobsRequestSchema, ListUserImportJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobs: t.procedure
    .input(Schema.toStandardSchemaV1(ListUserImportJobsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListUserImportJobsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

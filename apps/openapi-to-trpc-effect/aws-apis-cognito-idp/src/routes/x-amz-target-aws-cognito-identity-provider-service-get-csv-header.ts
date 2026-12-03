import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCSVHeaderRequestSchema, GetCSVHeaderResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeaderRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeader: t.procedure
    .input(Schema.toStandardSchemaV1(GetCSVHeaderRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCSVHeaderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

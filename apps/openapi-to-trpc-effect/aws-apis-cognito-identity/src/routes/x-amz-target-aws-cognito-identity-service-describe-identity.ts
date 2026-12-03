import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeIdentityInputSchema, IdentityDescriptionSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceDescribeIdentityRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceDescribeIdentity: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeIdentityInputSchema))
    .output(Schema.toStandardSchemaV1(IdentityDescriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

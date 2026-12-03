import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceUntagResourceRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceUntagResource: t.procedure
    .input(Schema.toStandardSchemaV1(UntagResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(UntagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

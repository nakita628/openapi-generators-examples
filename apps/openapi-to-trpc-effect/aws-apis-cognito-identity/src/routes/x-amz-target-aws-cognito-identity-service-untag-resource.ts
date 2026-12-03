import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UntagResourceInputSchema, UntagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceUntagResourceRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceUntagResource: t.procedure
    .input(Schema.toStandardSchemaV1(UntagResourceInputSchema))
    .output(Schema.toStandardSchemaV1(UntagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

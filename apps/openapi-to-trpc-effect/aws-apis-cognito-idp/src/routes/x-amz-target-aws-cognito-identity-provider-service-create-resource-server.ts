import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateResourceServerRequestSchema,
  CreateResourceServerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServerRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServer: t.procedure
    .input(Schema.toStandardSchemaV1(CreateResourceServerRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateResourceServerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

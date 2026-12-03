import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateResourceServerRequestSchema,
  UpdateResourceServerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServerRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServer: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateResourceServerRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateResourceServerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

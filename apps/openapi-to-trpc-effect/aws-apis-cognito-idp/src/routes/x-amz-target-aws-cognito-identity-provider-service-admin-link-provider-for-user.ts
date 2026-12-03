import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AdminLinkProviderForUserRequestSchema,
  AdminLinkProviderForUserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUserRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUser: t.procedure
    .input(Schema.toStandardSchemaV1(AdminLinkProviderForUserRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminLinkProviderForUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AdminDisableProviderForUserRequestSchema,
  AdminDisableProviderForUserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUserRouter =
  t.router({
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUser: t.procedure
      .input(Schema.toStandardSchemaV1(AdminDisableProviderForUserRequestSchema))
      .output(Schema.toStandardSchemaV1(AdminDisableProviderForUserResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

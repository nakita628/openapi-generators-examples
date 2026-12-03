import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UnlinkDeveloperIdentityInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentityRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentity: t.procedure
    .input(Schema.toStandardSchemaV1(UnlinkDeveloperIdentityInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UnlinkIdentityInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceUnlinkIdentityRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceUnlinkIdentity: t.procedure
    .input(Schema.toStandardSchemaV1(UnlinkIdentityInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

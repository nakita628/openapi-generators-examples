import { initTRPC, TRPCError } from '@trpc/server'
import { ListIdentitiesInputSchema, ListIdentitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceListIdentitiesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceListIdentities: t.procedure
    .input(ListIdentitiesInputSchema)
    .output(ListIdentitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListUserPoolsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListUserPoolsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListUserPools: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListUserPoolsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

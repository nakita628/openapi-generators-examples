import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListIdentityPoolsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceListIdentityPoolsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceListIdentityPools: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListIdentityPoolsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

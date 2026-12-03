import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListIdentityPoolsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceListIdentityPoolsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceListIdentityPools: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListIdentityPoolsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListUserPoolsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListUserPoolsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListUserPools: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListUserPoolsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

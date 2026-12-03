import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeChapCredentialsInputSchema,
  DescribeChapCredentialsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeChapCredentialsRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeChapCredentials: t.procedure
    .input(DescribeChapCredentialsInputSchema)
    .output(DescribeChapCredentialsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

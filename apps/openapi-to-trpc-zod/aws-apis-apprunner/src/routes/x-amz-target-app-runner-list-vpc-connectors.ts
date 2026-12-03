import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListVpcConnectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListVpcConnectorsRouter = t.router({
  postXAmzTargetAppRunnerListVpcConnectors: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListVpcConnectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

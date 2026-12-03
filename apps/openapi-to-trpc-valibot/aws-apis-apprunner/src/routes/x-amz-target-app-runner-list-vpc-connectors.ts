import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListVpcConnectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListVpcConnectorsRouter = t.router({
  postXAmzTargetAppRunnerListVpcConnectors: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListVpcConnectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

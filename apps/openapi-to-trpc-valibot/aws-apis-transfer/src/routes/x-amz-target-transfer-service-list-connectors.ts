import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListConnectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListConnectorsRouter = t.router({
  postXAmzTargetTransferServiceListConnectors: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListConnectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

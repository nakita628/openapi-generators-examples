import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListServersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListServersRouter = t.router({
  postXAmzTargetTransferServiceListServers: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

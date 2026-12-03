import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListCustomRoutingAcceleratorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAcceleratorsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAccelerators: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListCustomRoutingAcceleratorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

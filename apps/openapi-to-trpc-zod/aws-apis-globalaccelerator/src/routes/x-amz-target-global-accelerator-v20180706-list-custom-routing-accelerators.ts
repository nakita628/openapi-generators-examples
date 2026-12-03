import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListCustomRoutingAcceleratorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAcceleratorsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAccelerators: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListCustomRoutingAcceleratorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAcceleratorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListAcceleratorsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListAccelerators: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListAcceleratorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

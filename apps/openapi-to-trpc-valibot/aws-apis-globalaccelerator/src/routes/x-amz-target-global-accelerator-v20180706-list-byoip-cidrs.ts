import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListByoipCidrsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListByoipCidrsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListByoipCidrs: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListByoipCidrsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

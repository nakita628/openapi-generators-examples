import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListByoipCidrsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListByoipCidrsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListByoipCidrs: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListByoipCidrsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

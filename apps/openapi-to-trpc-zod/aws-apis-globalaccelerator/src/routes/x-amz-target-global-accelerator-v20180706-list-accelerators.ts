import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAcceleratorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListAcceleratorsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListAccelerators: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListAcceleratorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

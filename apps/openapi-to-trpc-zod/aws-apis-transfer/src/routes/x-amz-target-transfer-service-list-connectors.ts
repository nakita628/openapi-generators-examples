import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListConnectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListConnectorsRouter = t.router({
  postXAmzTargetTransferServiceListConnectors: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListConnectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

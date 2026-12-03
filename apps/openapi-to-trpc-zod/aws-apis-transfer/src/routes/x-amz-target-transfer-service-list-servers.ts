import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListServersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListServersRouter = t.router({
  postXAmzTargetTransferServiceListServers: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

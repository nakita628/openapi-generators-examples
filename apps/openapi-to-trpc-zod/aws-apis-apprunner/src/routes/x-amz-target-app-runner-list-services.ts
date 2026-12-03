import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListServicesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListServicesRouter = t.router({
  postXAmzTargetAppRunnerListServices: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListServicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

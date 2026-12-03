import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListInstancesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceListInstancesRouter = t.router({
  postXAmzTargetSWBExternalServiceListInstances: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

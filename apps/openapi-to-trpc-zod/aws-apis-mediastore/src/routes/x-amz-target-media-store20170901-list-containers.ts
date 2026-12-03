import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListContainersOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901ListContainersRouter = t.router({
  postXAmzTargetMediaStore20170901ListContainers: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListContainersOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

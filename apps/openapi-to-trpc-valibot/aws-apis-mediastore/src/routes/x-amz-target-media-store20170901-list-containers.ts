import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListContainersOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901ListContainersRouter = t.router({
  postXAmzTargetMediaStore20170901ListContainers: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListContainersOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

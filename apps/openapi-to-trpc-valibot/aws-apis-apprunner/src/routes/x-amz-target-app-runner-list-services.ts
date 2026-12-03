import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListServicesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListServicesRouter = t.router({
  postXAmzTargetAppRunnerListServices: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListServicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

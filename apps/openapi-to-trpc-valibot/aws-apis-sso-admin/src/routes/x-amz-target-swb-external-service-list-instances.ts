import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListInstancesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceListInstancesRouter = t.router({
  postXAmzTargetSWBExternalServiceListInstances: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

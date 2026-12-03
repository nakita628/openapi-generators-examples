import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListServicesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624ListServicesRouter = t.router({
  postXAmzTargetServiceQuotasV20190624ListServices: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListServicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

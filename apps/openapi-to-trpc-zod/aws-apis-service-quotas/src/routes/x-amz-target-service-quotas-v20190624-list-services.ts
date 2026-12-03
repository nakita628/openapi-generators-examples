import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListServicesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624ListServicesRouter = t.router({
  postXAmzTargetServiceQuotasV20190624ListServices: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListServicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

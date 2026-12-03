import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListDomainsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListDomainsRouter = t.router({
  postXAmzTargetSageMakerListDomains: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListDomainsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

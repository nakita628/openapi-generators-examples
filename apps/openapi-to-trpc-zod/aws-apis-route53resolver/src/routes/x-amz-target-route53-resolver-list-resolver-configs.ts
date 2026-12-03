import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListResolverConfigsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListResolverConfigsRouter = t.router({
  postXAmzTargetRoute53ResolverListResolverConfigs: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListResolverConfigsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

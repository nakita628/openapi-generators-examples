import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListResolverConfigsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListResolverConfigsRouter = t.router({
  postXAmzTargetRoute53ResolverListResolverConfigs: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListResolverConfigsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

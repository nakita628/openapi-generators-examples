import { initTRPC, TRPCError } from '@trpc/server'
import { GetResolverConfigRequestSchema, GetResolverConfigResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetResolverConfigRouter = t.router({
  postXAmzTargetRoute53ResolverGetResolverConfig: t.procedure
    .input(GetResolverConfigRequestSchema)
    .output(GetResolverConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

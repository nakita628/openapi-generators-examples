import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetResolverQueryLogConfigRequestSchema,
  GetResolverQueryLogConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetResolverQueryLogConfigRouter = t.router({
  postXAmzTargetRoute53ResolverGetResolverQueryLogConfig: t.procedure
    .input(GetResolverQueryLogConfigRequestSchema)
    .output(GetResolverQueryLogConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

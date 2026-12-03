import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteResolverQueryLogConfigRequestSchema,
  DeleteResolverQueryLogConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverDeleteResolverQueryLogConfigRouter = t.router({
  postXAmzTargetRoute53ResolverDeleteResolverQueryLogConfig: t.procedure
    .input(DeleteResolverQueryLogConfigRequestSchema)
    .output(DeleteResolverQueryLogConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

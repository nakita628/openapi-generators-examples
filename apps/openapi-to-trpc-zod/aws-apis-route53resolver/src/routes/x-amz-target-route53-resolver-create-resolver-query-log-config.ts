import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateResolverQueryLogConfigRequestSchema,
  CreateResolverQueryLogConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverCreateResolverQueryLogConfigRouter = t.router({
  postXAmzTargetRoute53ResolverCreateResolverQueryLogConfig: t.procedure
    .input(CreateResolverQueryLogConfigRequestSchema)
    .output(CreateResolverQueryLogConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

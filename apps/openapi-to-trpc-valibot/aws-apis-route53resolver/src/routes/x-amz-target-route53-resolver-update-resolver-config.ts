import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateResolverConfigRequestSchema,
  UpdateResolverConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverUpdateResolverConfigRouter = t.router({
  postXAmzTargetRoute53ResolverUpdateResolverConfig: t.procedure
    .input(UpdateResolverConfigRequestSchema)
    .output(UpdateResolverConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

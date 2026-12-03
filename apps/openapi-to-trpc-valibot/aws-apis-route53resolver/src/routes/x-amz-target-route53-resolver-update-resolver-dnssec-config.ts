import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateResolverDnssecConfigRequestSchema,
  UpdateResolverDnssecConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverUpdateResolverDnssecConfigRouter = t.router({
  postXAmzTargetRoute53ResolverUpdateResolverDnssecConfig: t.procedure
    .input(UpdateResolverDnssecConfigRequestSchema)
    .output(UpdateResolverDnssecConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

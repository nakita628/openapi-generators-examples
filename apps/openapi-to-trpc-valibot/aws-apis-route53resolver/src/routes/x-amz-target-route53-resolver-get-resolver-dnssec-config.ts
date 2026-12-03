import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetResolverDnssecConfigRequestSchema,
  GetResolverDnssecConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetResolverDnssecConfigRouter = t.router({
  postXAmzTargetRoute53ResolverGetResolverDnssecConfig: t.procedure
    .input(GetResolverDnssecConfigRequestSchema)
    .output(GetResolverDnssecConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

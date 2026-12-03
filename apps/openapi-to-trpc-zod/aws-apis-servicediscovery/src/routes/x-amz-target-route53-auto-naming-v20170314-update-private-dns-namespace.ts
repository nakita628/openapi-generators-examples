import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdatePrivateDnsNamespaceRequestSchema,
  UpdatePrivateDnsNamespaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespaceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespace: t.procedure
    .input(UpdatePrivateDnsNamespaceRequestSchema)
    .output(UpdatePrivateDnsNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

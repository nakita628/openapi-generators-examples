import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreatePublicDnsNamespaceRequestSchema,
  CreatePublicDnsNamespaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespaceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespace: t.procedure
    .input(CreatePublicDnsNamespaceRequestSchema)
    .output(CreatePublicDnsNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

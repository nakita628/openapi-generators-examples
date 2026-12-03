import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdatePublicDnsNamespaceRequestSchema,
  UpdatePublicDnsNamespaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespaceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespace: t.procedure
    .input(UpdatePublicDnsNamespaceRequestSchema)
    .output(UpdatePublicDnsNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

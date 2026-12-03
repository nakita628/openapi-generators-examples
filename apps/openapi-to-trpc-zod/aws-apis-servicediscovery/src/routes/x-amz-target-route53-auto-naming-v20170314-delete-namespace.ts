import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteNamespaceRequestSchema, DeleteNamespaceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314DeleteNamespaceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314DeleteNamespace: t.procedure
    .input(DeleteNamespaceRequestSchema)
    .output(DeleteNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

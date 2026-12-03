import { initTRPC, TRPCError } from '@trpc/server'
import { CreateHttpNamespaceRequestSchema, CreateHttpNamespaceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314CreateHttpNamespaceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314CreateHttpNamespace: t.procedure
    .input(CreateHttpNamespaceRequestSchema)
    .output(CreateHttpNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

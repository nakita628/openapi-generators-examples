import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteNamespaceRequestSchema, DeleteNamespaceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314DeleteNamespaceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314DeleteNamespace: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteNamespaceRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteNamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

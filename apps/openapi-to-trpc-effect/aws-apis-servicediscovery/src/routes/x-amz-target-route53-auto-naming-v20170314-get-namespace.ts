import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetNamespaceRequestSchema, GetNamespaceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314GetNamespaceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314GetNamespace: t.procedure
    .input(Schema.toStandardSchemaV1(GetNamespaceRequestSchema))
    .output(Schema.toStandardSchemaV1(GetNamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

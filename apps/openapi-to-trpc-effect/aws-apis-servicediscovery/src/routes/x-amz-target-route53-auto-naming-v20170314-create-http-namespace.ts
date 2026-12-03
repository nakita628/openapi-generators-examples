import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateHttpNamespaceRequestSchema, CreateHttpNamespaceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314CreateHttpNamespaceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314CreateHttpNamespace: t.procedure
    .input(Schema.toStandardSchemaV1(CreateHttpNamespaceRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateHttpNamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

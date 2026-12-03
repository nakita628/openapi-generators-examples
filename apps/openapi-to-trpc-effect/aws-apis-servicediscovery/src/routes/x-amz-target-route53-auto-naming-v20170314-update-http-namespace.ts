import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateHttpNamespaceRequestSchema, UpdateHttpNamespaceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespaceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespace: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateHttpNamespaceRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateHttpNamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

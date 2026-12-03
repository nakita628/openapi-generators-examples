import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreatePrivateDnsNamespaceRequestSchema,
  CreatePrivateDnsNamespaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespaceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespace: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePrivateDnsNamespaceRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePrivateDnsNamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreatePublicDnsNamespaceRequestSchema,
  CreatePublicDnsNamespaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespaceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespace: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePublicDnsNamespaceRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePublicDnsNamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

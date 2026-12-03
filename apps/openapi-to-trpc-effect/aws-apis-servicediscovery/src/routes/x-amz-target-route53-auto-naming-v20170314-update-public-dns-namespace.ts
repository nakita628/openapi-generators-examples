import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdatePublicDnsNamespaceRequestSchema,
  UpdatePublicDnsNamespaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespaceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespace: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePublicDnsNamespaceRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdatePublicDnsNamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

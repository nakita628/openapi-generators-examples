import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdatePrivateDnsNamespaceRequestSchema,
  UpdatePrivateDnsNamespaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespaceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespace: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePrivateDnsNamespaceRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdatePrivateDnsNamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteNamespaceRequestSchema, DeleteNamespaceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceDeleteNamespace: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteNamespaceRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteNamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

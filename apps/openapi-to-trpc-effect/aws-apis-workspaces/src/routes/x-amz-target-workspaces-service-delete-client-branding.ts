import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteClientBrandingRequestSchema, DeleteClientBrandingResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDeleteClientBrandingRouter = t.router({
  postXAmzTargetWorkspacesServiceDeleteClientBranding: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteClientBrandingRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteClientBrandingResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

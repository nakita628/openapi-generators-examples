import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportClientBrandingRequestSchema, ImportClientBrandingResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceImportClientBrandingRouter = t.router({
  postXAmzTargetWorkspacesServiceImportClientBranding: t.procedure
    .input(Schema.toStandardSchemaV1(ImportClientBrandingRequestSchema))
    .output(Schema.toStandardSchemaV1(ImportClientBrandingResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

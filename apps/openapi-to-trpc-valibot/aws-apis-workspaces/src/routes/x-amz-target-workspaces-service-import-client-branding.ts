import { initTRPC, TRPCError } from '@trpc/server'
import { ImportClientBrandingRequestSchema, ImportClientBrandingResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceImportClientBrandingRouter = t.router({
  postXAmzTargetWorkspacesServiceImportClientBranding: t.procedure
    .input(ImportClientBrandingRequestSchema)
    .output(ImportClientBrandingResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

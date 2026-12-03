import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetCatalogImportStatusRequestSchema,
  GetCatalogImportStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetCatalogImportStatusRouter = t.router({
  postXAmzTargetAWSGlueGetCatalogImportStatus: t.procedure
    .input(GetCatalogImportStatusRequestSchema)
    .output(GetCatalogImportStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

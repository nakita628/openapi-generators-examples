import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetParametersForImportRequestSchema,
  GetParametersForImportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGetParametersForImportRouter = t.router({
  postXAmzTargetTrentServiceGetParametersForImport: t.procedure
    .input(GetParametersForImportRequestSchema)
    .output(GetParametersForImportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

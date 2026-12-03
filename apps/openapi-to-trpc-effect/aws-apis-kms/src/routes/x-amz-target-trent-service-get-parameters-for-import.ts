import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetParametersForImportRequestSchema,
  GetParametersForImportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGetParametersForImportRouter = t.router({
  postXAmzTargetTrentServiceGetParametersForImport: t.procedure
    .input(Schema.toStandardSchemaV1(GetParametersForImportRequestSchema))
    .output(Schema.toStandardSchemaV1(GetParametersForImportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

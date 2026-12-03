import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportKeyMaterialRequestSchema, ImportKeyMaterialResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceImportKeyMaterialRouter = t.router({
  postXAmzTargetTrentServiceImportKeyMaterial: t.procedure
    .input(Schema.toStandardSchemaV1(ImportKeyMaterialRequestSchema))
    .output(Schema.toStandardSchemaV1(ImportKeyMaterialResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

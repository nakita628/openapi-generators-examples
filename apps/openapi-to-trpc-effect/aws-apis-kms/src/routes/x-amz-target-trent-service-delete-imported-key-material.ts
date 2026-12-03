import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteImportedKeyMaterialRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceDeleteImportedKeyMaterialRouter = t.router({
  postXAmzTargetTrentServiceDeleteImportedKeyMaterial: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteImportedKeyMaterialRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

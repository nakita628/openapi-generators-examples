import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteImportedKeyMaterialRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceDeleteImportedKeyMaterialRouter = t.router({
  postXAmzTargetTrentServiceDeleteImportedKeyMaterial: t.procedure
    .input(DeleteImportedKeyMaterialRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

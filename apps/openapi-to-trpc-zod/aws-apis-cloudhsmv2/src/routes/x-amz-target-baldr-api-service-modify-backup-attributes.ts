import { initTRPC, TRPCError } from '@trpc/server'
import {
  ModifyBackupAttributesRequestSchema,
  ModifyBackupAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetBaldrApiServiceModifyBackupAttributesRouter = t.router({
  postXAmzTargetBaldrApiServiceModifyBackupAttributes: t.procedure
    .input(ModifyBackupAttributesRequestSchema)
    .output(ModifyBackupAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

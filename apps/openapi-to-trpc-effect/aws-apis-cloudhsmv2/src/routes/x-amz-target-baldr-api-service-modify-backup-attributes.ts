import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ModifyBackupAttributesRequestSchema,
  ModifyBackupAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetBaldrApiServiceModifyBackupAttributesRouter = t.router({
  postXAmzTargetBaldrApiServiceModifyBackupAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyBackupAttributesRequestSchema))
    .output(Schema.toStandardSchemaV1(ModifyBackupAttributesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

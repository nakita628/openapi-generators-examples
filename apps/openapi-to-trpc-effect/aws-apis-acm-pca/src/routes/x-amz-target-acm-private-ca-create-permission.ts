import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatePermissionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCACreatePermissionRouter = t.router({
  postXAmzTargetACMPrivateCACreatePermission: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePermissionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePermissionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCADeletePermissionRouter = t.router({
  postXAmzTargetACMPrivateCADeletePermission: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePermissionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

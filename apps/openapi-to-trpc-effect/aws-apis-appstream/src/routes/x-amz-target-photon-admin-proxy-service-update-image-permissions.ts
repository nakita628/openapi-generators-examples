import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateImagePermissionsRequestSchema,
  UpdateImagePermissionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceUpdateImagePermissionsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceUpdateImagePermissions: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateImagePermissionsRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateImagePermissionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

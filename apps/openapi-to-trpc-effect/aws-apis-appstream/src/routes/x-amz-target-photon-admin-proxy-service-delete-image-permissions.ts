import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteImagePermissionsRequestSchema,
  DeleteImagePermissionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteImagePermissionsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteImagePermissions: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteImagePermissionsRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteImagePermissionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

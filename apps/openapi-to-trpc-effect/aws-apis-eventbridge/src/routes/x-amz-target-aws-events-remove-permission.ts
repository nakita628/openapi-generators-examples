import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RemovePermissionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsRemovePermissionRouter = t.router({
  postXAmzTargetAWSEventsRemovePermission: t.procedure
    .input(Schema.toStandardSchemaV1(RemovePermissionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

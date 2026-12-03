import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutMailboxPermissionsRequestSchema,
  PutMailboxPermissionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServicePutMailboxPermissionsRouter = t.router({
  postXAmzTargetWorkMailServicePutMailboxPermissions: t.procedure
    .input(PutMailboxPermissionsRequestSchema)
    .output(PutMailboxPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

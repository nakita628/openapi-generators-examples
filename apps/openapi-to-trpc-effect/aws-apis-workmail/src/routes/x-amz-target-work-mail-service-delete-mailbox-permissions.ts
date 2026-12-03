import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteMailboxPermissionsRequestSchema,
  DeleteMailboxPermissionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteMailboxPermissionsRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteMailboxPermissions: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteMailboxPermissionsRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteMailboxPermissionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

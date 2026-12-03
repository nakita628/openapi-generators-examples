import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutMailboxPermissionsRequestSchema,
  PutMailboxPermissionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServicePutMailboxPermissionsRouter = t.router({
  postXAmzTargetWorkMailServicePutMailboxPermissions: t.procedure
    .input(Schema.toStandardSchemaV1(PutMailboxPermissionsRequestSchema))
    .output(Schema.toStandardSchemaV1(PutMailboxPermissionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

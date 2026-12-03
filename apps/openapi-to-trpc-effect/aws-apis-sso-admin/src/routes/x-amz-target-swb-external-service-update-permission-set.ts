import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdatePermissionSetRequestSchema, UpdatePermissionSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceUpdatePermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceUpdatePermissionSet: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePermissionSetRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdatePermissionSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

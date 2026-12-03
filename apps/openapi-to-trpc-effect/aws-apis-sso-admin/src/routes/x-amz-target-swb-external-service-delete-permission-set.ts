import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePermissionSetRequestSchema, DeletePermissionSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDeletePermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceDeletePermissionSet: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePermissionSetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeletePermissionSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatePermissionSetRequestSchema, CreatePermissionSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceCreatePermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceCreatePermissionSet: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePermissionSetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePermissionSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

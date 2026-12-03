import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeletePermissionsBoundaryFromPermissionSetRequestSchema,
  DeletePermissionsBoundaryFromPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSetRouter =
  t.router({
    postXAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSet: t.procedure
      .input(Schema.toStandardSchemaV1(DeletePermissionsBoundaryFromPermissionSetRequestSchema))
      .output(Schema.toStandardSchemaV1(DeletePermissionsBoundaryFromPermissionSetResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

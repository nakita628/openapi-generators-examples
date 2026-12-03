import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetPermissionsBoundaryForPermissionSetRequestSchema,
  GetPermissionsBoundaryForPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSet: t.procedure
    .input(Schema.toStandardSchemaV1(GetPermissionsBoundaryForPermissionSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetPermissionsBoundaryForPermissionSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

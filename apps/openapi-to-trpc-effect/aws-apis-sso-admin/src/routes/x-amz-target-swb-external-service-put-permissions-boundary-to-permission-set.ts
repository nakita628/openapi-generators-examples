import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutPermissionsBoundaryToPermissionSetRequestSchema,
  PutPermissionsBoundaryToPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSet: t.procedure
    .input(Schema.toStandardSchemaV1(PutPermissionsBoundaryToPermissionSetRequestSchema))
    .output(Schema.toStandardSchemaV1(PutPermissionsBoundaryToPermissionSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

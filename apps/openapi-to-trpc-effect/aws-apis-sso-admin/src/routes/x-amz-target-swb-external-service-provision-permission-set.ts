import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ProvisionPermissionSetRequestSchema,
  ProvisionPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceProvisionPermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceProvisionPermissionSet: t.procedure
    .input(Schema.toStandardSchemaV1(ProvisionPermissionSetRequestSchema))
    .output(Schema.toStandardSchemaV1(ProvisionPermissionSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

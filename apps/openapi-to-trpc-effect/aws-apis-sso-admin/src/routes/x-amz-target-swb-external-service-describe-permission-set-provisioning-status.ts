import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribePermissionSetProvisioningStatusRequestSchema,
  DescribePermissionSetProvisioningStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatusRouter = t.router({
  postXAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatus: t.procedure
    .input(Schema.toStandardSchemaV1(DescribePermissionSetProvisioningStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribePermissionSetProvisioningStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

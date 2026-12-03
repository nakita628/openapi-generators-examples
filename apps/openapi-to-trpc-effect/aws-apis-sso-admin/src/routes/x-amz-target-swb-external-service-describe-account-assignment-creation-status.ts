import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeAccountAssignmentCreationStatusRequestSchema,
  DescribeAccountAssignmentCreationStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatusRouter = t.router({
  postXAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatus: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAccountAssignmentCreationStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAccountAssignmentCreationStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

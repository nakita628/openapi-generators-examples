import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeAccountAssignmentDeletionStatusRequestSchema,
  DescribeAccountAssignmentDeletionStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatusRouter = t.router({
  postXAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatus: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAccountAssignmentDeletionStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAccountAssignmentDeletionStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

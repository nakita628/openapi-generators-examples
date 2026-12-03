import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeAccountAssignmentDeletionStatusRequestSchema,
  DescribeAccountAssignmentDeletionStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatusRouter = t.router({
  postXAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatus: t.procedure
    .input(DescribeAccountAssignmentDeletionStatusRequestSchema)
    .output(DescribeAccountAssignmentDeletionStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

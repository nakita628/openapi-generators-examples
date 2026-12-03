import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeAccountAssignmentCreationStatusRequestSchema,
  DescribeAccountAssignmentCreationStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatusRouter = t.router({
  postXAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatus: t.procedure
    .input(DescribeAccountAssignmentCreationStatusRequestSchema)
    .output(DescribeAccountAssignmentCreationStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

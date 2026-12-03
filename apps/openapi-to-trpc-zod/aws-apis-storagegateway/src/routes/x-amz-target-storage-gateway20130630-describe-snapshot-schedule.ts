import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeSnapshotScheduleInputSchema,
  DescribeSnapshotScheduleOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeSnapshotScheduleRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeSnapshotSchedule: t.procedure
    .input(DescribeSnapshotScheduleInputSchema)
    .output(DescribeSnapshotScheduleOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

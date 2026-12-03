import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeSnapshotScheduleInputSchema,
  DescribeSnapshotScheduleOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeSnapshotScheduleRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeSnapshotSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeSnapshotScheduleInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeSnapshotScheduleOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

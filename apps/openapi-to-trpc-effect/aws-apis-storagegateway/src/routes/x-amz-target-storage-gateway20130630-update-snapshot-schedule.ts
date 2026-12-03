import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateSnapshotScheduleInputSchema,
  UpdateSnapshotScheduleOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateSnapshotScheduleRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateSnapshotSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSnapshotScheduleInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateSnapshotScheduleOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

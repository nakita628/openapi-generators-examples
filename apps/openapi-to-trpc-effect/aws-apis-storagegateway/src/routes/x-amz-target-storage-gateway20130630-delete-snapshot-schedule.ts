import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteSnapshotScheduleInputSchema,
  DeleteSnapshotScheduleOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DeleteSnapshotScheduleRouter = t.router({
  postXAmzTargetStorageGateway20130630DeleteSnapshotSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSnapshotScheduleInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteSnapshotScheduleOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

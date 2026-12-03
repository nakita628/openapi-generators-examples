import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SyncAckDeleteDtoSchema,
  SyncAckDtoSchema,
  SyncAckSetDtoSchema,
  SyncStreamDtoSchema,
} from '../components'

const t = initTRPC.create()

export const syncRouter = t.router({
  getSyncAck: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SyncAckDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncAck: t.procedure.input(Schema.toStandardSchemaV1(SyncAckSetDtoSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSyncAck: t.procedure
    .input(Schema.toStandardSchemaV1(SyncAckDeleteDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncStream: t.procedure.input(Schema.toStandardSchemaV1(SyncStreamDtoSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

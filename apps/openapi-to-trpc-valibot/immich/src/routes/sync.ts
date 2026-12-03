import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SyncAckDeleteDtoSchema,
  SyncAckDtoSchema,
  SyncAckSetDtoSchema,
  SyncStreamDtoSchema,
} from '../components'

const t = initTRPC.create()

export const syncRouter = t.router({
  getSyncAck: t.procedure.output(v.array(SyncAckDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSyncAck: t.procedure.input(SyncAckSetDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSyncAck: t.procedure.input(SyncAckDeleteDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSyncStream: t.procedure.input(SyncStreamDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

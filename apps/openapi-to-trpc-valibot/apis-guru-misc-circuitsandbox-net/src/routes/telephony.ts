import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConversationItemSchema } from '../components'

const t = initTRPC.create()

export const telephonyRouter = t.router({
  getTelephonyDeviceInfos: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTelephonyTelephonyConversationId: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTelephonyTelephonyConversationIdJournal: t.procedure
    .input(
      v.object({
        telephonyConversationId: v.pipe(v.string(), v.maxCodePoints(2048)),
        timestamp: v.optional(
          v.pipe(v.number(), v.minValue(0), v.maxValue(9223372036854776000)),
          0,
        ),
        numberOfEntries: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(100)), 25),
        direction: v.optional(v.picklist(['AFTER', 'BEFORE', 'BOTH']), 'AFTER'),
        journalFilter: v.optional(
          v.picklist([
            'ALL',
            'MISSED',
            'DIALED',
            'RECEIVED',
            'DIVERTED',
            'VOICEMAILS',
            'UNHERAD_VOICEMAILS',
          ]),
          'ALL',
        ),
      }),
    )
    .output(v.array(ConversationItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

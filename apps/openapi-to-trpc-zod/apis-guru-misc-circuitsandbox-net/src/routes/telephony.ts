import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        telephonyConversationId: z.string().max(2048),
        timestamp: z.number().min(0).max(9223372036854776000).default(0).exactOptional(),
        numberOfEntries: z.number().min(1).max(100).default(25).exactOptional(),
        direction: z.enum(['AFTER', 'BEFORE', 'BOTH']).default('AFTER').exactOptional(),
        journalFilter: z
          .enum([
            'ALL',
            'MISSED',
            'DIALED',
            'RECEIVED',
            'DIVERTED',
            'VOICEMAILS',
            'UNHERAD_VOICEMAILS',
          ])
          .default('ALL')
          .exactOptional(),
      }),
    )
    .output(z.array(ConversationItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

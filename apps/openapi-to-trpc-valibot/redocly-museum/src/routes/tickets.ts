import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BuyMuseumTicketsSchema, MuseumTicketsConfirmationSchema } from '../components'

const t = initTRPC.create()

export const ticketsRouter = t.router({
  postTickets: t.procedure
    .input(BuyMuseumTicketsSchema)
    .output(MuseumTicketsConfirmationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTicketsTicketIdQr: t.procedure
    .input(
      v.object({
        ticketId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

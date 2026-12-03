import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({ ticketId: z.uuid().meta({ examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'] }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BuyMuseumTicketsSchema, MuseumTicketsConfirmationSchema } from '../components'

const t = initTRPC.create()

export const ticketsRouter = t.router({
  postTickets: t.procedure
    .input(Schema.toStandardSchemaV1(BuyMuseumTicketsSchema))
    .output(Schema.toStandardSchemaV1(MuseumTicketsConfirmationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTicketsTicketIdQr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticketId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

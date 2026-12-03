import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccessTokenSchema, TicketSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthTickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ client_id: Schema.String, message: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthTicketsTicketId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TicketSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthTicketsTicketIdExchange: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

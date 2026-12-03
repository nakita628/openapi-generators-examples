import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AbuseTicketCreateSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AbuseTickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals([
              'A_RECORD',
              'CHILD_ABUSE',
              'CONTENT',
              'FRAUD_WIRE',
              'IP_BLOCK',
              'MALWARE',
              'NETWORK_ABUSE',
              'PHISHING',
              'SPAM',
            ]),
          ),
          closed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sourceDomainOrIp: Schema.optionalKey(Schema.String),
          target: Schema.optionalKey(Schema.String),
          createdStart: Schema.optionalKey(Schema.String),
          createdEnd: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AbuseTickets: t.procedure
    .input(Schema.toStandardSchemaV1(AbuseTicketCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AbuseTicketsTicketId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ticketId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

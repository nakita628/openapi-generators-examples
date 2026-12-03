import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AbuseTicketCreateSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AbuseTickets: t.procedure
    .input(
      v.object({
        type: v.optional(
          v.picklist([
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
        closed: v.optional(v.boolean(), false),
        sourceDomainOrIp: v.optional(v.string()),
        target: v.optional(v.string()),
        createdStart: v.optional(v.string()),
        createdEnd: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AbuseTickets: t.procedure.input(AbuseTicketCreateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AbuseTicketsTicketId: t.procedure.input(v.object({ ticketId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

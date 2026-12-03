import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AbuseTicketCreateSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AbuseTickets: t.procedure
    .input(
      z.object({
        type: z
          .enum([
            'A_RECORD',
            'CHILD_ABUSE',
            'CONTENT',
            'FRAUD_WIRE',
            'IP_BLOCK',
            'MALWARE',
            'NETWORK_ABUSE',
            'PHISHING',
            'SPAM',
          ])
          .exactOptional(),
        closed: z.boolean().default(false).exactOptional(),
        sourceDomainOrIp: z.string().exactOptional(),
        target: z.string().exactOptional(),
        createdStart: z.string().exactOptional(),
        createdEnd: z.string().exactOptional(),
        limit: z.int().max(100).default(100).exactOptional(),
        offset: z.int().default(0).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AbuseTickets: t.procedure.input(AbuseTicketCreateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AbuseTicketsTicketId: t.procedure.input(z.object({ ticketId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

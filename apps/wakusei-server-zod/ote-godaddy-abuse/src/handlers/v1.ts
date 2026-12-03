import { os } from '@orpc/server'
import * as z from 'zod'
import { AbuseTicketCreateSchema } from '../components'

export const getV1AbuseTickets = os
  .route({
    method: 'GET',
    path: '/v1/abuse/tickets',
    tags: ['v1'],
    summary: 'List all abuse tickets ids that match user provided filters',
    successDescription: 'Success',
  })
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
      closed: z.stringbool().default(false).exactOptional(),
      sourceDomainOrIp: z.string().exactOptional(),
      target: z.string().exactOptional(),
      createdStart: z.string().exactOptional(),
      createdEnd: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(100),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AbuseTickets = os
  .route({
    method: 'POST',
    path: '/v1/abuse/tickets',
    tags: ['v1'],
    summary: 'Create a new abuse ticket',
    successDescription: 'No response was specified',
  })
  .input(AbuseTicketCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AbuseTicketsTicketId = os
  .route({
    method: 'GET',
    path: '/v1/abuse/tickets/{ticketId}',
    tags: ['v1'],
    summary: 'Return the abuse ticket data for a given ticket id',
    successDescription: 'Success',
  })
  .input(z.object({ ticketId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

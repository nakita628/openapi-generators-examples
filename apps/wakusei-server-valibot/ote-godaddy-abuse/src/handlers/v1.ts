import { os } from '@orpc/server'
import * as v from 'valibot'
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
      closed: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      sourceDomainOrIp: v.optional(v.string()),
      target: v.optional(v.string()),
      createdStart: v.optional(v.string()),
      createdEnd: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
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
  .input(v.object({ ticketId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

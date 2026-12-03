import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'type?': type(
        "'A_RECORD' | 'CHILD_ABUSE' | 'CONTENT' | 'FRAUD_WIRE' | 'IP_BLOCK' | 'MALWARE' | 'NETWORK_ABUSE' | 'PHISHING' | 'SPAM'",
      ),
      'closed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sourceDomainOrIp?': type('string'),
      'target?': type('string'),
      'createdStart?': type('string'),
      'createdEnd?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ ticketId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

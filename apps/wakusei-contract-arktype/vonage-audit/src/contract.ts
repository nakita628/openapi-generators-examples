import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { AuditEventSchema, AuditRespSchema, EventTypesSchema } from './components'

export const contract = {
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      summary: 'Retrieve audit events',
      description:
        'Get a series of audit events describing changes made to your Vonage API account over time.\n',
    })
    .input(
      type({
        'event_type?': EventTypesSchema,
        'date_from?': type('string'),
        'date_to?': type('string'),
        'search_text?': type('string'),
        'page?': type('string'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(AuditRespSchema),
  getEventsId: oc
    .route({
      method: 'GET',
      path: '/events/{id}',
      summary: 'Retrieve individual audit event',
      description: 'Get the specified audit event.\n',
    })
    .input(type({ id: type('string') }))
    .output(AuditEventSchema),
}

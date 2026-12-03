import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        event_type: v.optional(EventTypesSchema),
        date_from: v.optional(v.string()),
        date_to: v.optional(v.string()),
        search_text: v.optional(v.string()),
        page: v.optional(v.string()),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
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
    .input(v.object({ id: v.string() }))
    .output(AuditEventSchema),
}

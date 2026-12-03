import { os } from '@orpc/server'
import * as z from 'zod'
import { AuditEventSchema, AuditRespSchema, EventTypesSchema } from '../components'

export const getEvents = os
  .route({
    method: 'GET',
    path: '/events',
    summary: 'Retrieve audit events',
    description:
      'Get a series of audit events describing changes made to your Vonage API account over time.\n',
  })
  .input(
    z.object({
      event_type: EventTypesSchema.exactOptional(),
      date_from: z.string().exactOptional(),
      date_to: z.string().exactOptional(),
      search_text: z.string().exactOptional(),
      page: z.string().exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(30)
        .exactOptional(),
    }),
  )
  .output(AuditRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsId = os
  .route({
    method: 'GET',
    path: '/events/{id}',
    summary: 'Retrieve individual audit event',
    description: 'Get the specified audit event.\n',
  })
  .input(z.object({ id: z.string() }))
  .output(AuditEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

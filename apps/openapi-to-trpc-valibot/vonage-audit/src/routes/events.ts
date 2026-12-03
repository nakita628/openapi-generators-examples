import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AuditEventSchema,
  AuditEventTypesRespSchema,
  AuditRespSchema,
  EventTypesSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      v.object({
        event_type: v.optional(EventTypesSchema),
        date_from: v.optional(v.string()),
        date_to: v.optional(v.string()),
        search_text: v.optional(v.string()),
        page: v.optional(v.string()),
        size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
      }),
    )
    .output(AuditRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsEvents: t.procedure.output(AuditEventTypesRespSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEventsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AuditEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

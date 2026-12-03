import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        event_type: EventTypesSchema.exactOptional(),
        date_from: z.string().exactOptional(),
        date_to: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        page: z.string().exactOptional(),
        size: z.int().min(1).max(100).default(30).exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(AuditEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsEventId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EventSchema, EventSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const eventRouter = t.router({
  getEvent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

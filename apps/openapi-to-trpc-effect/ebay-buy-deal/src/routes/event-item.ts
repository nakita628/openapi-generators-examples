import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EventItemSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const eventItemRouter = t.router({
  getEventItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category_ids: Schema.optionalKey(Schema.String),
          delivery_country: Schema.optionalKey(Schema.String),
          event_ids: Schema.String,
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventItemSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EventRecordSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          deal: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['all', 'clicks', 'contacts'])),
          nexttoken: Schema.optionalKey(Schema.String),
          queryexecutionid: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EventRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

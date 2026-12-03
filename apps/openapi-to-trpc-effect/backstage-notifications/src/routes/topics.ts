import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTopicsResponseSchema, NotificationSeveritySchema } from '../components'

const t = initTRPC.create()

export const topicsRouter = t.router({
  getTopics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          read: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          saved: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          createdAfter: Schema.optionalKey(Schema.String),
          minimumSeverity: Schema.optionalKey(NotificationSeveritySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTopicsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

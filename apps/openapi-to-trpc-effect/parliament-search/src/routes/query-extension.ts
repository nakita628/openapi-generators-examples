import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const queryExtensionRouter = t.router({
  getQueryExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension: Schema.Literals(['atom', 'rss', 'html', 'json']),
          q: Schema.String,
          start: Schema.optionalKey(Schema.Number),
          count: Schema.optionalKey(Schema.Number),
          subdomains: Schema.optionalKey(Schema.String),
          inUrlPrefixes: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

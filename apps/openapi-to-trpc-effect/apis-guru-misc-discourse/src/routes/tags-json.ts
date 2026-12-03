import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const tagsJsonRouter = t.router({
  getTagsJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extras: Schema.optionalKey(
            Schema.Struct({ categories: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                id: Schema.optionalKey(Schema.String),
                pm_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                target_tag: Schema.optionalKey(Schema.NullOr(Schema.String)),
                text: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const tagsJsonRouter = t.router({
  getTagsJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                text: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                pm_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                target_tag: Schema.optionalKey(Schema.NullOr(Schema.String)),
              }),
            ),
          ),
          extras: Schema.optionalKey(
            Schema.Struct({ categories: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

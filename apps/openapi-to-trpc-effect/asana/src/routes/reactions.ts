import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NextPageSchema, ReactionCompactSchema } from '../components'

const t = initTRPC.create()

export const reactionsRouter = t.router({
  getReactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          target: Schema.String,
          emoji_base: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ReactionCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

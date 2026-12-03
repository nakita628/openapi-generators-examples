import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TopicListResponseSchema } from '../components'

const t = initTRPC.create()

export const topicsRouter = t.router({
  getTopicsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TopicListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

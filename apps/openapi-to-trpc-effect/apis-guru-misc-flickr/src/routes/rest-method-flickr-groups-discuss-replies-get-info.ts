import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StatSchema, TopicReplySchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsDiscussRepliesGetInfoRouter = t.router({
  getRestMethodFlickrGroupsDiscussRepliesGetInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          group_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)),
          ),
          topic_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          reply_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reply: Schema.optionalKey(TopicReplySchema),
          stat: Schema.optionalKey(StatSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

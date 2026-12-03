import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StatSchema, TopicSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsDiscussTopicsGetInfoRouter = t.router({
  getRestMethodFlickrGroupsDiscussTopicsGetInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          group_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)),
          ),
          topic_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stat: Schema.optionalKey(StatSchema),
          topic: Schema.optionalKey(TopicSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

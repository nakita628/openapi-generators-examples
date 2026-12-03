import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TopicSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsDiscussTopicsGetListRouter = t.router({
  getRestMethodFlickrGroupsDiscussTopicsGetList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          group_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)),
          ),
          page: Schema.optionalKey(Schema.Number),
          per_page: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          iconfarm: Schema.optionalKey(Schema.Number),
          iconserver: Schema.optionalKey(Schema.Number),
          ispoolmoderated: Schema.optionalKey(Schema.Boolean),
          lang: Schema.optionalKey(Schema.String),
          members: Schema.optionalKey(Schema.Number),
          name: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number),
          pages: Schema.optionalKey(Schema.Number),
          per_page: Schema.optionalKey(Schema.Number),
          privacy: Schema.optionalKey(Schema.Number),
          topics: Schema.optionalKey(Schema.Array(TopicSchema)),
          total: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

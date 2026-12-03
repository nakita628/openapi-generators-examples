import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GroupSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsGetInfoRouter = t.router({
  getRestMethodFlickrGroupsGetInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          group_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)),
          ),
          group_path_alias: Schema.optionalKey(Schema.String),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group: Schema.optionalKey(GroupSchema),
          stat: Schema.optionalKey(StatSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

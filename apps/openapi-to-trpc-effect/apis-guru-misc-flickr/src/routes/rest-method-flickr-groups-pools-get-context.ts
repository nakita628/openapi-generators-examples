import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ContextPhotoSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsPoolsGetContextRouter = t.router({
  getRestMethodFlickrGroupsPoolsGetContext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          photo_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          group_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
          nextphoto: Schema.optionalKey(ContextPhotoSchema),
          prevphoto: Schema.optionalKey(ContextPhotoSchema),
          stat: Schema.optionalKey(StatSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsPoolsGetPhotosRouter = t.router({
  getRestMethodFlickrGroupsPoolsGetPhotos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          group_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ photos: Schema.optionalKey(Schema.Array(PhotoSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SizeSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosGetSizesRouter = t.router({
  getRestMethodFlickrPhotosGetSizes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          photo_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sizes: Schema.optionalKey(
            Schema.Struct({
              canblog: Schema.optionalKey(Schema.Number),
              candownload: Schema.optionalKey(Schema.Number),
              canprint: Schema.optionalKey(Schema.Number),
              sizes: Schema.optionalKey(Schema.Array(SizeSchema)),
            }),
          ),
          stat: Schema.optionalKey(StatSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateClipFromVODResponseSchema,
  DeleteVideosResponseSchema,
  GetVideosResponseSchema,
} from '../components'

const t = initTRPC.create()

export const videosRouter = t.router({
  postVideosClips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          editor_id: Schema.String,
          broadcaster_id: Schema.String,
          vod_id: Schema.String,
          vod_offset: Schema.Number.check(Schema.isInt32()),
          duration: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          title: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateClipFromVODResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          user_id: Schema.optionalKey(Schema.String),
          game_id: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          period: Schema.optionalKey(Schema.Literals(['all', 'day', 'month', 'week'])),
          sort: Schema.optionalKey(Schema.Literals(['time', 'trending', 'views'])),
          type: Schema.optionalKey(Schema.Literals(['all', 'archive', 'highlight', 'upload'])),
          first: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetVideosResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideos: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(DeleteVideosResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

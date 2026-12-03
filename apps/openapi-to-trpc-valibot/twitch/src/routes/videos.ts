import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateClipFromVODResponseSchema,
  DeleteVideosResponseSchema,
  GetVideosResponseSchema,
} from '../components'

const t = initTRPC.create()

export const videosRouter = t.router({
  postVideosClips: t.procedure
    .input(
      v.object({
        editor_id: v.string(),
        broadcaster_id: v.string(),
        vod_id: v.string(),
        vod_offset: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        duration: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        title: v.string(),
      }),
    )
    .output(CreateClipFromVODResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideos: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.array(v.string()),
          user_id: v.string(),
          game_id: v.string(),
          language: v.string(),
          period: v.picklist(['all', 'day', 'month', 'week']),
          sort: v.picklist(['time', 'trending', 'views']),
          type: v.picklist(['all', 'archive', 'highlight', 'upload']),
          first: v.string(),
          after: v.string(),
          before: v.string(),
        }),
      ),
    )
    .output(GetVideosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideos: t.procedure
    .input(v.object({ id: v.array(v.string()) }))
    .output(DeleteVideosResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateClipFromVODResponseSchema,
  DeleteVideosResponseSchema,
  GetVideosResponseSchema,
} from '../components'

const t = initTRPC.create()

export const videosRouter = t.router({
  postVideosClips: t.procedure
    .input(
      z.object({
        editor_id: z.string(),
        broadcaster_id: z.string(),
        vod_id: z.string(),
        vod_offset: z.int32(),
        duration: z.float32().exactOptional(),
        title: z.string(),
      }),
    )
    .output(CreateClipFromVODResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideos: t.procedure
    .input(
      z.object({
        id: z.array(z.string()).exactOptional(),
        user_id: z.string().exactOptional(),
        game_id: z.string().exactOptional(),
        language: z.string().exactOptional(),
        period: z.enum(['all', 'day', 'month', 'week']).exactOptional(),
        sort: z.enum(['time', 'trending', 'views']).exactOptional(),
        type: z.enum(['all', 'archive', 'highlight', 'upload']).exactOptional(),
        first: z.string().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(GetVideosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideos: t.procedure
    .input(z.object({ id: z.array(z.string()) }))
    .output(DeleteVideosResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

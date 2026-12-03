import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateClipResponseSchema,
  GetClipsDownloadResponseSchema,
  GetClipsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const clipsRouter = t.router({
  getClips: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string().exactOptional(),
        game_id: z.string().exactOptional(),
        id: z.array(z.string()).exactOptional(),
        started_at: z.iso.datetime({ offset: true }).exactOptional(),
        ended_at: z.iso.datetime({ offset: true }).exactOptional(),
        first: z.int32().exactOptional(),
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
        is_featured: z.boolean().exactOptional(),
      }),
    )
    .output(GetClipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClips: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        title: z.string().exactOptional(),
        duration: z.float32().exactOptional(),
      }),
    )
    .output(CreateClipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClipsDownloads: t.procedure
    .input(
      z.object({ editor_id: z.string(), broadcaster_id: z.string(), clip_id: z.array(z.string()) }),
    )
    .output(GetClipsDownloadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

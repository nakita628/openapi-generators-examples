import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VideoReleaseBaseResponseSchema, VideoReleaseFullResponseSchema } from '../components'

const t = initTRPC.create()

export const videoReleaseRouter = t.router({
  getVideoRelease: t.procedure
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(VideoReleaseFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideoReleaseSearch: t.procedure
    .input(
      z.object({
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(VideoReleaseBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideoReleaseSearch: t.procedure
    .input(
      z.object({
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(VideoReleaseBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

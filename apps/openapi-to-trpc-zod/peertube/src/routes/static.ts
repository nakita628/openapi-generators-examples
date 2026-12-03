import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const staticRouter = t.router({
  getStaticWebVideosFilename: t.procedure.input(z.object({ filename: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStaticWebVideosPrivateFilename: t.procedure
    .input(z.object({ filename: z.string(), videoFileToken: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStaticStreamingPlaylistsHlsFilename: t.procedure
    .input(z.object({ filename: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStaticStreamingPlaylistsHlsPrivateFilename: t.procedure
    .input(
      z.object({
        filename: z.string(),
        videoFileToken: z.string().exactOptional(),
        reinjectVideoFileToken: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const staticRouter = t.router({
  getStaticWebVideosFilename: t.procedure.input(v.object({ filename: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStaticWebVideosPrivateFilename: t.procedure
    .input(v.object({ filename: v.string(), videoFileToken: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStaticStreamingPlaylistsHlsFilename: t.procedure
    .input(v.object({ filename: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStaticStreamingPlaylistsHlsPrivateFilename: t.procedure
    .input(
      v.object({
        filename: v.string(),
        videoFileToken: v.optional(v.string()),
        reinjectVideoFileToken: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

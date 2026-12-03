import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const go2rtcRouter = t.router({
  getGo2rtcStreams: t.procedure.output(v.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGo2rtcStreamsStreamName: t.procedure
    .input(v.object({ stream_name: v.union([v.string(), v.null()]) }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGo2rtcStreamsStreamName: t.procedure
    .input(v.object({ stream_name: v.string(), src: v.optional(v.string(), '') }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGo2rtcStreamsStreamName: t.procedure
    .input(v.object({ stream_name: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGo2rtcStreamsStreamNameBitrate: t.procedure
    .input(v.object({ stream_name: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

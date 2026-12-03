import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const go2rtcRouter = t.router({
  getGo2rtcStreams: t.procedure.output(z.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGo2rtcStreamsStreamName: t.procedure
    .input(z.object({ stream_name: z.union([z.string(), z.null()]) }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGo2rtcStreamsStreamName: t.procedure
    .input(z.object({ stream_name: z.string(), src: z.string().default('').exactOptional() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGo2rtcStreamsStreamName: t.procedure
    .input(z.object({ stream_name: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGo2rtcStreamsStreamNameBitrate: t.procedure
    .input(z.object({ stream_name: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IdSchema, ShortUUIDSchema, UUIDv4Schema } from '../components'

const t = initTRPC.create()

export const downloadRouter = t.router({
  getDownloadVideosGenerateVideoIdOrUUID: t.procedure
    .input(
      z.object({
        videoIdOrUUID: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        videoFileIds: z.array(z.int()),
        videoFileToken: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

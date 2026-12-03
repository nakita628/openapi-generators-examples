import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IdSchema, ShortUUIDSchema, UUIDv4Schema } from '../components'

const t = initTRPC.create()

export const downloadRouter = t.router({
  getDownloadVideosGenerateVideoIdOrUUID: t.procedure
    .input(
      v.object({
        videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        videoFileIds: v.array(v.pipe(v.number(), v.integer())),
        videoFileToken: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

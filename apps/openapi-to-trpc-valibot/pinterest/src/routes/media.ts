import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MediaSchema, MediaUploadCreateRequestSchema, MediaUploadSchema } from '../components'

const t = initTRPC.create()

export const mediaRouter = t.router({
  getMedia: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(MediaSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMedia: t.procedure
    .input(MediaUploadCreateRequestSchema)
    .output(MediaUploadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaMediaId: t.procedure
    .input(v.object({ media_id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
    .output(MediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

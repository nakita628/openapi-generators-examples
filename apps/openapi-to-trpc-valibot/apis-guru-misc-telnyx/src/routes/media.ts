import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MediaResourceSchema, PaginationMetaSchema, UploadMediaRequestSchema } from '../components'

const t = initTRPC.create()

export const mediaRouter = t.router({
  getMedia: t.procedure
    .output(v.partial(v.object({ data: v.array(MediaResourceSchema), meta: PaginationMetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMedia: t.procedure
    .input(UploadMediaRequestSchema)
    .output(v.partial(v.object({ data: MediaResourceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaMediaName: t.procedure
    .input(v.object({ media_name: v.string() }))
    .output(v.partial(v.object({ data: MediaResourceSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMediaMediaName: t.procedure
    .input(
      v.object({
        media_name: v.string(),
        media_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL where the media to be stored in Telnyx network is currently hosted. The maximum allowed size is 20 MB.',
            ),
            v.metadata({ examples: ['http://www.example.com/audio.mp3'] }),
          ),
        ),
        ttl_secs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
            ),
            v.metadata({ examples: [86400] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: MediaResourceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaMediaName: t.procedure.input(v.object({ media_name: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMediaMediaNameDownload: t.procedure.input(v.object({ media_name: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

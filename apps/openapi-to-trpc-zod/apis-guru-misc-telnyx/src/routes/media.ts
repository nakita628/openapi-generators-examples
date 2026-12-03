import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MediaResourceSchema, PaginationMetaSchema, UploadMediaRequestSchema } from '../components'

const t = initTRPC.create()

export const mediaRouter = t.router({
  getMedia: t.procedure
    .output(
      z.object({
        data: z.array(MediaResourceSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMedia: t.procedure
    .input(UploadMediaRequestSchema)
    .output(z.object({ data: MediaResourceSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaMediaName: t.procedure
    .input(z.object({ media_name: z.string() }))
    .output(z.object({ data: MediaResourceSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMediaMediaName: t.procedure
    .input(
      z.object({
        media_name: z.string(),
        media_url: z
          .string()
          .meta({
            description:
              'The URL where the media to be stored in Telnyx network is currently hosted. The maximum allowed size is 20 MB.',
            examples: ['http://www.example.com/audio.mp3'],
          })
          .exactOptional(),
        ttl_secs: z
          .int()
          .meta({
            description:
              'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
            examples: [86400],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: MediaResourceSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaMediaName: t.procedure.input(z.object({ media_name: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMediaMediaNameDownload: t.procedure.input(z.object({ media_name: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

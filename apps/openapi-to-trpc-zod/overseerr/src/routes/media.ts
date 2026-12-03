import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MediaInfoSchema, PageInfoSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const mediaRouter = t.router({
  getMedia: t.procedure
    .input(
      z.object({
        take: z
          .number()
          .nullable()
          .meta({ examples: [20] })
          .exactOptional(),
        skip: z
          .number()
          .nullable()
          .meta({ examples: [0] })
          .exactOptional(),
        filter: z
          .enum(['all', 'available', 'partial', 'allavailable', 'processing', 'pending', 'deleted'])
          .nullable()
          .exactOptional(),
        sort: z.enum(['added', 'modified', 'mediaAdded']).default('added').exactOptional(),
      }),
    )
    .output(
      z.object({
        pageInfo: PageInfoSchema.exactOptional(),
        results: z.array(MediaInfoSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaMediaId: t.procedure.input(z.object({ mediaId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMediaMediaIdStatus: t.procedure
    .input(
      z.object({
        mediaId: z.string(),
        status: z.enum(['available', 'partial', 'processing', 'pending', 'unknown', 'deleted']),
        is4k: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(MediaInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaMediaIdWatchData: t.procedure
    .input(z.object({ mediaId: z.string() }))
    .output(
      z.object({
        data: z
          .object({
            playCount7Days: z.number().exactOptional(),
            playCount30Days: z.number().exactOptional(),
            playCount: z.number().exactOptional(),
            users: z.array(UserSchema).exactOptional(),
          })
          .exactOptional(),
        data4k: z
          .object({
            playCount7Days: z.number().exactOptional(),
            playCount30Days: z.number().exactOptional(),
            playCount: z.number().exactOptional(),
            users: z.array(UserSchema).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MediaInfoSchema, PageInfoSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const mediaRouter = t.router({
  getMedia: t.procedure
    .input(
      v.object({
        take: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [20] }))),
        skip: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [0] }))),
        filter: v.optional(
          v.nullable(
            v.picklist([
              'all',
              'available',
              'partial',
              'allavailable',
              'processing',
              'pending',
              'deleted',
            ]),
          ),
        ),
        sort: v.optional(v.picklist(['added', 'modified', 'mediaAdded']), 'added'),
      }),
    )
    .output(v.partial(v.object({ pageInfo: PageInfoSchema, results: v.array(MediaInfoSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaMediaId: t.procedure.input(v.object({ mediaId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMediaMediaIdStatus: t.procedure
    .input(
      v.object({
        mediaId: v.string(),
        status: v.picklist(['available', 'partial', 'processing', 'pending', 'unknown', 'deleted']),
        is4k: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(MediaInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaMediaIdWatchData: t.procedure
    .input(v.object({ mediaId: v.string() }))
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              playCount7Days: v.number(),
              playCount30Days: v.number(),
              playCount: v.number(),
              users: v.array(UserSchema),
            }),
          ),
          data4k: v.partial(
            v.object({
              playCount7Days: v.number(),
              playCount30Days: v.number(),
              playCount: v.number(),
              users: v.array(UserSchema),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

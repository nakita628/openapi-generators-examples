import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GifSchema, MetaSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const gifsRouter = t.router({
  getGifs: t.procedure
    .input(v.partial(v.object({ ids: v.string() })))
    .output(
      v.partial(
        v.object({ data: v.array(GifSchema), meta: MetaSchema, pagination: PaginationSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGifsRandom: t.procedure
    .input(v.partial(v.object({ tag: v.string(), rating: v.string() })))
    .output(v.partial(v.object({ data: GifSchema, meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGifsSearch: t.procedure
    .input(
      v.object({
        q: v.string(),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          25,
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        rating: v.optional(v.string()),
        lang: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(GifSchema), meta: MetaSchema, pagination: PaginationSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGifsTranslate: t.procedure
    .input(v.object({ s: v.string() }))
    .output(v.partial(v.object({ data: GifSchema, meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGifsTrending: t.procedure
    .input(
      v.object({
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          25,
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        rating: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(GifSchema), meta: MetaSchema, pagination: PaginationSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGifsGifId: t.procedure
    .input(
      v.object({
        gifId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(v.partial(v.object({ data: GifSchema, meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

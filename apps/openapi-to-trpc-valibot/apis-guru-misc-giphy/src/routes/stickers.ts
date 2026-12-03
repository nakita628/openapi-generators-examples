import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GifSchema, MetaSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const stickersRouter = t.router({
  getStickersRandom: t.procedure
    .input(v.partial(v.object({ tag: v.string(), rating: v.string() })))
    .output(v.partial(v.object({ data: GifSchema, meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStickersSearch: t.procedure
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
  getStickersTranslate: t.procedure
    .input(v.object({ s: v.string() }))
    .output(v.partial(v.object({ data: GifSchema, meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStickersTrending: t.procedure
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
})

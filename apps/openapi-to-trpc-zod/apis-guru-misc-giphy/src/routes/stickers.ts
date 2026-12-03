import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GifSchema, MetaSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const stickersRouter = t.router({
  getStickersRandom: t.procedure
    .input(z.object({ tag: z.string().exactOptional(), rating: z.string().exactOptional() }))
    .output(z.object({ data: GifSchema.exactOptional(), meta: MetaSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStickersSearch: t.procedure
    .input(
      z.object({
        q: z.string(),
        limit: z.int32().default(25).exactOptional(),
        offset: z.int32().default(0).exactOptional(),
        rating: z.string().exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(GifSchema).exactOptional(),
        meta: MetaSchema.exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStickersTranslate: t.procedure
    .input(z.object({ s: z.string() }))
    .output(z.object({ data: GifSchema.exactOptional(), meta: MetaSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStickersTrending: t.procedure
    .input(
      z.object({
        limit: z.int32().default(25).exactOptional(),
        offset: z.int32().default(0).exactOptional(),
        rating: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(GifSchema).exactOptional(),
        meta: MetaSchema.exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

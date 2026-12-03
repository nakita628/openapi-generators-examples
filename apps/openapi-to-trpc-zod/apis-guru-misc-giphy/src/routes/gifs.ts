import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GifSchema, MetaSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const gifsRouter = t.router({
  getGifs: t.procedure
    .input(z.object({ ids: z.string().exactOptional() }))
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
  getGifsRandom: t.procedure
    .input(z.object({ tag: z.string().exactOptional(), rating: z.string().exactOptional() }))
    .output(z.object({ data: GifSchema.exactOptional(), meta: MetaSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGifsSearch: t.procedure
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
  getGifsTranslate: t.procedure
    .input(z.object({ s: z.string() }))
    .output(z.object({ data: GifSchema.exactOptional(), meta: MetaSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGifsTrending: t.procedure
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
  getGifsGifId: t.procedure
    .input(z.object({ gifId: z.int32() }))
    .output(z.object({ data: GifSchema.exactOptional(), meta: MetaSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

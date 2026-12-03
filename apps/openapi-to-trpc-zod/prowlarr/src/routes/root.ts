import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rootRouter = t.router({
  getIdApi: t.procedure
    .input(
      z.object({
        id: z.int32(),
        t: z.string().exactOptional(),
        q: z.string().exactOptional(),
        cat: z.string().exactOptional(),
        imdbid: z.string().exactOptional(),
        tmdbid: z.int32().exactOptional(),
        extended: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        minage: z.int32().exactOptional(),
        maxage: z.int32().exactOptional(),
        minsize: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        maxsize: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        rid: z.int32().exactOptional(),
        tvmazeid: z.int32().exactOptional(),
        traktid: z.int32().exactOptional(),
        tvdbid: z.int32().exactOptional(),
        doubanid: z.int32().exactOptional(),
        season: z.int32().exactOptional(),
        ep: z.string().exactOptional(),
        album: z.string().exactOptional(),
        artist: z.string().exactOptional(),
        label: z.string().exactOptional(),
        track: z.string().exactOptional(),
        year: z.int32().exactOptional(),
        genre: z.string().exactOptional(),
        author: z.string().exactOptional(),
        title: z.string().exactOptional(),
        publisher: z.string().exactOptional(),
        configured: z.string().exactOptional(),
        source: z.string().exactOptional(),
        host: z.string().exactOptional(),
        server: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdDownload: t.procedure
    .input(
      z.object({
        id: z.int32(),
        link: z.string().exactOptional(),
        file: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get: t.procedure.input(z.object({ path: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPath: t.procedure.input(z.object({ path: z.string().regex(/^(?!api\/).*/) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

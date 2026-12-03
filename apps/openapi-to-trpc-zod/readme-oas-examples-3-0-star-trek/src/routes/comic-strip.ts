import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ComicStripBaseResponseSchema, ComicStripFullResponseSchema } from '../components'

const t = initTRPC.create()

export const comicStripRouter = t.router({
  getComicStrip: t.procedure
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(ComicStripFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComicStripSearch: t.procedure
    .input(
      z.object({
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(ComicStripBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postComicStripSearch: t.procedure
    .input(
      z.object({
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(ComicStripBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

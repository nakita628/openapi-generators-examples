import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MagazineSeriesBaseResponseSchema, MagazineSeriesFullResponseSchema } from '../components'

const t = initTRPC.create()

export const magazineSeriesRouter = t.router({
  getMagazineSeries: t.procedure
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(MagazineSeriesFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMagazineSeriesSearch: t.procedure
    .input(
      z.object({
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(MagazineSeriesBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMagazineSeriesSearch: t.procedure
    .input(
      z.object({
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(MagazineSeriesBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const archiveRouter = t.router({
  getArchiveDelete: t.procedure.input(z.object({ cid: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getArchiveDeleteNetwork: t.procedure.input(z.object({ nid: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getArchiveExport: t.procedure
    .input(z.object({ file: z.string(), fmt: z.enum(['kml', 'kml', 'kmzppa', 'shp', 'tiff']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArchiveList: t.procedure
    .input(
      z.object({
        n: z.float32().exactOptional(),
        e: z.float32().exactOptional(),
        s: z.float32().exactOptional(),
        w: z.float32().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

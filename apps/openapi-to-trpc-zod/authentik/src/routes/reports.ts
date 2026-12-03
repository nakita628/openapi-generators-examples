import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DataExportSchema, PaginatedDataExportListSchema } from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReportsExports: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedDataExportListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsExportsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(DataExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsExportsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

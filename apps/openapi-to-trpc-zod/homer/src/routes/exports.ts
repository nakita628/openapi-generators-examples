import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ExportRequestSchema,
  ExportResponseSchema,
  ExportStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  postExports: t.procedure
    .input(ExportRequestSchema)
    .output(ExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportsExportId: t.procedure
    .input(z.object({ exportId: z.string() }))
    .output(ExportStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportsExportIdDownload: t.procedure.input(z.object({ exportId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

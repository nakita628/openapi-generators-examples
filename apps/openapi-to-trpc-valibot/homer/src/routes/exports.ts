import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ exportId: v.string() }))
    .output(ExportStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportsExportIdDownload: t.procedure.input(v.object({ exportId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

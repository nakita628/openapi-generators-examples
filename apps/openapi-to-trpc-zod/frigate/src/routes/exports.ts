import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BatchExportBodySchema,
  BatchExportResponseSchema,
  ExportBulkDeleteBodySchema,
  ExportBulkReassignBodySchema,
  ExportModelSchema,
  GenericResponseSchema,
} from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  getExports: t.procedure
    .input(
      z.object({
        export_case_id: z.union([z.string(), z.null()]).exactOptional(),
        cameras: z.union([z.string(), z.null()]).default('all').exactOptional(),
        start_date: z.union([z.number(), z.null()]).exactOptional(),
        end_date: z.union([z.number(), z.null()]).exactOptional(),
      }),
    )
    .output(z.array(ExportModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsBatch: t.procedure
    .input(BatchExportBodySchema)
    .output(BatchExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportsExportId: t.procedure
    .input(z.object({ export_id: z.string() }))
    .output(ExportModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsDelete: t.procedure
    .input(ExportBulkDeleteBodySchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsReassign: t.procedure
    .input(ExportBulkReassignBodySchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

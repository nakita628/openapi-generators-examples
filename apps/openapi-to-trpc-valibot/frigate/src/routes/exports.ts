import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        export_case_id: v.optional(v.union([v.string(), v.null()])),
        cameras: v.optional(v.union([v.string(), v.null()]), 'all'),
        start_date: v.optional(v.union([v.number(), v.null()])),
        end_date: v.optional(v.union([v.number(), v.null()])),
      }),
    )
    .output(v.array(ExportModelSchema))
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
    .input(v.object({ export_id: v.string() }))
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

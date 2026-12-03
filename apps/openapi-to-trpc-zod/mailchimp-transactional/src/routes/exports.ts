import { initTRPC, TRPCError } from '@trpc/server'
import {
  ExportSchema,
  ExportsActivityRequestSchema,
  ExportsAllowlistRequestSchema,
  ExportsInfoRequestSchema,
  ExportsListRequestSchema,
  ExportsListResponseSchema,
  ExportsRejectsRequestSchema,
  ExportsWhitelistRequestSchema,
} from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  postExportsInfo: t.procedure
    .input(ExportsInfoRequestSchema)
    .output(ExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsList: t.procedure
    .input(ExportsListRequestSchema)
    .output(ExportsListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsRejects: t.procedure
    .input(ExportsRejectsRequestSchema)
    .output(ExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsWhitelist: t.procedure
    .input(ExportsWhitelistRequestSchema)
    .output(ExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsAllowlist: t.procedure
    .input(ExportsAllowlistRequestSchema)
    .output(ExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsActivity: t.procedure
    .input(ExportsActivityRequestSchema)
    .output(ExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

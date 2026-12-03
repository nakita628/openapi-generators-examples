import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateExporterRequestSchema, ExporterListSchema, ExporterSchema } from '../components'

const t = initTRPC.create()

export const otelRouter = t.router({
  getOtelExporters: t.procedure
    .input(z.object({ 'org-id': z.uuid() }))
    .output(ExporterListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOtelExporters: t.procedure
    .input(CreateExporterRequestSchema)
    .output(ExporterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOtelExportersOtelExporterId: t.procedure
    .input(z.object({ otel_exporter_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

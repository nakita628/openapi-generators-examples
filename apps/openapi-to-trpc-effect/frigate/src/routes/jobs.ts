import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExportJobModelSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsExport: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportJobModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsExportExportId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ export_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ExportJobModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

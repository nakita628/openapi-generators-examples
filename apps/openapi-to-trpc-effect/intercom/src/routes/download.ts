import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const downloadRouter = t.router({
  getDownloadReportingDataJobIdentifier: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ job_identifier: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDownloadContentDataJobIdentifier: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ job_identifier: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

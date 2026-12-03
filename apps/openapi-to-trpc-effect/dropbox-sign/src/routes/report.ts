import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReportCreateRequestSchema, ReportCreateResponseSchema } from '../components'

const t = initTRPC.create()

export const reportRouter = t.router({
  postReportCreate: t.procedure
    .input(Schema.toStandardSchemaV1(ReportCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ReportCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

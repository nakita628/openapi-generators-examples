import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LinkCollectionSchema, LinkSchema, ReportDefinitionSchema } from '../components'

const t = initTRPC.create()

export const ReportsRouter = t.router({
  getReports: t.procedure.output(Schema.toStandardSchemaV1(LinkCollectionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postReports: t.procedure
    .input(Schema.toStandardSchemaV1(ReportDefinitionSchema))
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

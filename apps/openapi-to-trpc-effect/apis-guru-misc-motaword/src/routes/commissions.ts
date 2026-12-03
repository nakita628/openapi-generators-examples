import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CommissionListSchema, ReportFilterSchema } from '../components'

const t = initTRPC.create()

export const commissionsRouter = t.router({
  getCommissions: t.procedure.output(Schema.toStandardSchemaV1(CommissionListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCommissions: t.procedure
    .input(Schema.toStandardSchemaV1(ReportFilterSchema))
    .output(Schema.toStandardSchemaV1(CommissionListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JournalExpressionDataTableSchema } from '../components'

const t = initTRPC.create()

export const ReferenceDataRouter = t.router({
  getReferenceDataJournalExpressionDataTable: t.procedure
    .output(Schema.toStandardSchemaV1(JournalExpressionDataTableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

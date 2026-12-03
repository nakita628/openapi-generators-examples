import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { HistoryExportEntitySchema } from '../components'

const t = initTRPC.create()

export const historyExportsRouter = t.router({
  postHistoryExports: t.procedure
    .output(Schema.toStandardSchemaV1(HistoryExportEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHistoryExportsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(HistoryExportEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

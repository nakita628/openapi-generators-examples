import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JournalsSchema } from '../components'

const t = initTRPC.create()

export const JournalsRouter = t.router({
  getJournals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          paymentsOnly: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JournalsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJournalsJournalID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ JournalID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(JournalsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJournalsJournalNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ JournalNumber: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JournalsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

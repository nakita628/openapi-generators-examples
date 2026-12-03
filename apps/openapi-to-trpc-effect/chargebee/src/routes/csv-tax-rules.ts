import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CsvTaxRuleSchema } from '../components'

const t = initTRPC.create()

export const csvTaxRulesRouter = t.router({
  postCsvTaxRules: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          csv_tax_rule: CsvTaxRuleSchema.annotate({
            description: 'Resource object representing csv_tax_rule',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

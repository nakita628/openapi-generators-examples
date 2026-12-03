import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CsvTaxRuleSchema } from '../components'

const t = initTRPC.create()

export const csvTaxRulesRouter = t.router({
  postCsvTaxRules: t.procedure
    .output(
      z
        .object({
          csv_tax_rule: CsvTaxRuleSchema.meta({
            description: 'Resource object representing csv_tax_rule',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

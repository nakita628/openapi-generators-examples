import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CsvTaxRuleSchema } from '../components'

const t = initTRPC.create()

export const csvTaxRulesRouter = t.router({
  postCsvTaxRules: t.procedure
    .output(
      v.pipe(
        v.object({
          csv_tax_rule: v.pipe(
            CsvTaxRuleSchema,
            v.description('Resource object representing csv_tax_rule'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

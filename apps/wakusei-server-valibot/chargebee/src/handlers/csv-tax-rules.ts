import { os } from '@orpc/server'
import * as v from 'valibot'
import { CsvTaxRuleSchema } from '../components'

export const postCsvTaxRules = os
  .route({
    method: 'POST',
    path: '/csv_tax_rules',
    tags: ['csv_tax_rules'],
    summary: 'Taxes Csv import',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

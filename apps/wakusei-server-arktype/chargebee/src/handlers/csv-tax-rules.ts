import { os } from '@orpc/server'
import { type } from 'arktype'
import { CsvTaxRuleSchema } from '../components'

export const postCsvTaxRules = os
  .route({
    method: 'POST',
    path: '/csv_tax_rules',
    tags: ['csv_tax_rules'],
    summary: 'Taxes Csv import',
  })
  .output(
    type({ csv_tax_rule: CsvTaxRuleSchema.describe('Resource object representing csv_tax_rule') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

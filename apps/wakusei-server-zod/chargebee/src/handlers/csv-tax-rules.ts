import { os } from '@orpc/server'
import * as z from 'zod'
import { CsvTaxRuleSchema } from '../components'

export const postCsvTaxRules = os
  .route({
    method: 'POST',
    path: '/csv_tax_rules',
    tags: ['csv_tax_rules'],
    summary: 'Taxes Csv import',
  })
  .output(
    z
      .object({
        csv_tax_rule: CsvTaxRuleSchema.meta({
          description: 'Resource object representing csv_tax_rule',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

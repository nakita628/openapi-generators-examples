import { os } from '@orpc/server'
import { ImportSummaryObjectSchema, SetupSchema } from '../components'

export const postSetup = os
  .route({
    method: 'POST',
    path: '/Setup',
    tags: ['Accounting'],
    summary: 'Sets the chart of accounts, the conversion date and conversion balances',
    successDescription: 'Success - returns a summary of the chart of accounts updates',
  })
  .input(SetupSchema)
  .output(ImportSummaryObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

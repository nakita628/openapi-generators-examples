import { os } from '@orpc/server'
import { JournalExpressionDataTableSchema } from '../components'

export const getReferenceDataJournalExpressionDataTable = os
  .route({
    method: 'GET',
    path: '/ReferenceData/JournalExpressionDataTable',
    tags: ['Reference'],
    summary: 'Gets the journal expression data schema',
    description:
      'Gets the data schema for all available journal expression values. Includes table names, column names and data types.',
    successDescription: 'The journal expression data table object.',
  })
  .output(JournalExpressionDataTableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

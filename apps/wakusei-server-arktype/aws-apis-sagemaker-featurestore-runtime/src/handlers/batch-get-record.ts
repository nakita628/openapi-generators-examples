import { os } from '@orpc/server'
import { type } from 'arktype'
import { BatchGetRecordIdentifierSchema, BatchGetRecordResponseSchema } from '../components'

export const postBatchGetRecord = os
  .route({
    method: 'POST',
    path: '/BatchGetRecord',
    description: 'Retrieves a batch of <code>Records</code> from a <code>FeatureGroup</code>.',
    successDescription: 'Success',
  })
  .input(
    type({
      Identifiers: type(type(BatchGetRecordIdentifierSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
        ),
    }),
  )
  .output(BatchGetRecordResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

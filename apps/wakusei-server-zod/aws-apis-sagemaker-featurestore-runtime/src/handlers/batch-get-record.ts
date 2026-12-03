import { os } from '@orpc/server'
import * as z from 'zod'
import { BatchGetRecordIdentifierSchema, BatchGetRecordResponseSchema } from '../components'

export const postBatchGetRecord = os
  .route({
    method: 'POST',
    path: '/BatchGetRecord',
    description: 'Retrieves a batch of <code>Records</code> from a <code>FeatureGroup</code>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Identifiers: z
        .array(BatchGetRecordIdentifierSchema)
        .min(1)
        .max(10)
        .meta({
          description:
            'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
        }),
    }),
  )
  .output(BatchGetRecordResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

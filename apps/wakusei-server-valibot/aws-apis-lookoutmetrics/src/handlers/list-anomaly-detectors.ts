import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListAnomalyDetectorsResponseSchema } from '../components'

export const postListAnomalyDetectors = os
  .route({
    method: 'POST',
    path: '/ListAnomalyDetectors',
    description:
      '<p>Lists the detectors in the current AWS Region.</p> <p>Amazon Lookout for Metrics API actions are eventually consistent. If you do a read operation on a resource immediately after creating or modifying it, use retries to allow time for the write operation to complete.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListAnomalyDetectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

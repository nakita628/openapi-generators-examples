import { os } from '@orpc/server'
import { AwayStatusReasonListSchema } from '../components'

export const getAwayStatusReasons = os
  .route({
    method: 'GET',
    path: '/away_status_reasons',
    tags: ['Away Status Reasons'],
    summary: 'List all away status reasons',
    description:
      'Returns a list of all away status reasons configured for the workspace, including deleted ones.',
    successDescription: 'Successful response',
  })
  .output(AwayStatusReasonListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

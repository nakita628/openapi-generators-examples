import { os } from '@orpc/server'
import { type } from 'arktype'
import { SosBucketUsageSchema } from '../components'

export const getSosBucketsUsage = os
  .route({
    method: 'GET',
    path: '/sos-buckets-usage',
    tags: ['sos'],
    summary: 'List SOS Buckets Usage',
    successDescription: '200',
  })
  .output(type({ 'sos-buckets-usage?': type(SosBucketUsageSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

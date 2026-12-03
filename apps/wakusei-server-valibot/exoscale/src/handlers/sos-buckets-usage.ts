import { os } from '@orpc/server'
import * as v from 'valibot'
import { SosBucketUsageSchema } from '../components'

export const getSosBucketsUsage = os
  .route({
    method: 'GET',
    path: '/sos-buckets-usage',
    tags: ['sos'],
    summary: 'List SOS Buckets Usage',
    successDescription: '200',
  })
  .output(v.partial(v.object({ 'sos-buckets-usage': v.array(SosBucketUsageSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

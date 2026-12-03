import { os } from '@orpc/server'
import * as z from 'zod'
import { SosBucketUsageSchema } from '../components'

export const getSosBucketsUsage = os
  .route({
    method: 'GET',
    path: '/sos-buckets-usage',
    tags: ['sos'],
    summary: 'List SOS Buckets Usage',
    successDescription: '200',
  })
  .output(z.object({ 'sos-buckets-usage': z.array(SosBucketUsageSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

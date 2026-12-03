import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeCertificatesResponseSchema, FilterListSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeCertificates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates',
    description: 'Provides a description of the certificate.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          FilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters applied to the certificates described in the form of key-value pairs. Valid values are <code>certificate-arn</code> and <code>certificate-id</code>.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeCertificatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

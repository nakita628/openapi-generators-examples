import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeCertificatesResponseSchema, FilterListSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeCertificates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates',
    description: 'Provides a description of the certificate.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Filters: z
        .intersection(
          FilterListSchema,
          z
            .any()
            .meta({
              description:
                'Filters applied to the certificates described in the form of key-value pairs. Valid values are <code>certificate-arn</code> and <code>certificate-id</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeCertificatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CertificateStatusesSchema,
  FiltersSchema,
  ListCertificatesResponseSchema,
  SortBySchema,
  SortOrderSchema,
} from '../components'

export const postXAmzTargetCertificateManagerListCertificates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CertificateManager.ListCertificates',
    description:
      'Retrieves a list of certificate ARNs and domain names. You can request that only certificates that match a specific status be listed. You can also filter by specific attributes of the certificate. Default filtering returns only <code>RSA_2048</code> certificates. For more information, see <a>Filters</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxItems: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CertificateStatuses: z
        .intersection(
          CertificateStatusesSchema,
          z.any().meta({ description: 'Filter the certificate list by status value.' }),
        )
        .exactOptional(),
      Includes: z
        .intersection(
          FiltersSchema,
          z
            .any()
            .meta({
              description:
                'Filter the certificate list. For more information, see the <a>Filters</a> structure.',
            }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          SortBySchema,
          z
            .any()
            .meta({
              description:
                'Specifies the field to sort results by. If you specify <code>SortBy</code>, you must also specify <code>SortOrder</code>.',
            }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          SortOrderSchema,
          z
            .any()
            .meta({
              description:
                'Specifies the order of sorted results. If you specify <code>SortOrder</code>, you must also specify <code>SortBy</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListCertificatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

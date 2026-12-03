import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxItems: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CertificateStatuses: v.optional(
        v.intersect([
          CertificateStatusesSchema,
          v.pipe(v.any(), v.description('Filter the certificate list by status value.')),
        ]),
      ),
      Includes: v.optional(
        v.intersect([
          FiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filter the certificate list. For more information, see the <a>Filters</a> structure.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          SortBySchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the field to sort results by. If you specify <code>SortBy</code>, you must also specify <code>SortOrder</code>.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the order of sorted results. If you specify <code>SortOrder</code>, you must also specify <code>SortBy</code>.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListCertificatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CertificateStatusesSchema,
  FiltersSchema,
  ListCertificatesResponseSchema,
  SortBySchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerListCertificatesRouter = t.router({
  postXAmzTargetCertificateManagerListCertificates: t.procedure
    .input(
      v.partial(
        v.object({
          MaxItems: v.string(),
          NextToken: v.string(),
          CertificateStatuses: v.intersect([
            CertificateStatusesSchema,
            v.pipe(v.any(), v.description('Filter the certificate list by status value.')),
          ]),
          Includes: v.intersect([
            FiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filter the certificate list. For more information, see the <a>Filters</a> structure.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            SortBySchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies the field to sort results by. If you specify <code>SortBy</code>, you must also specify <code>SortOrder</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies the order of sorted results. If you specify <code>SortOrder</code>, you must also specify <code>SortBy</code>.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListCertificatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

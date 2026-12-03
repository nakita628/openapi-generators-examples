import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

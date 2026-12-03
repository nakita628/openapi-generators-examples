import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeCertificatesResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeCertificatesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeCertificates: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

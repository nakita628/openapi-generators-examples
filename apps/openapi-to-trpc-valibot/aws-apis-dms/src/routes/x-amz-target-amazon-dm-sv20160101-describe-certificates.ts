import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeCertificatesResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeCertificatesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeCertificates: t.procedure
    .input(
      v.partial(
        v.object({
          MaxRecords: v.string(),
          Marker: v.string(),
          Filters: v.intersect([
            FilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters applied to the certificates described in the form of key-value pairs. Valid values are <code>certificate-arn</code> and <code>certificate-id</code>.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeCertificatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

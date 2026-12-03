import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const getActionDescribeCertificates = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeCertificates',
    description:
      '<p>Lists the set of CA certificates provided by Amazon RDS for this Amazon Web Services account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CertificateIdentifier: z.string().exactOptional(),
      Filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeCertificates'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeCertificates = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeCertificates',
    description:
      '<p>Lists the set of CA certificates provided by Amazon RDS for this Amazon Web Services account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeCertificates'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

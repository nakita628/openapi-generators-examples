import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeServicesResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPriceListServiceDescribeServicesRouter = t.router({
  postXAmzTargetAWSPriceListServiceDescribeServices: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServiceCode: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The code for the service whose information you want to retrieve, such as <code>AmazonEC2</code>. You can use the <code>ServiceCode</code> to filter the results in a <code>GetProducts</code> call. To retrieve a list of all services, leave this blank.',
              }),
          )
          .exactOptional(),
        FormatVersion: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The format version that you want the response to be in.</p> <p>Valid values are: <code>aws_v1</code> </p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeServicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

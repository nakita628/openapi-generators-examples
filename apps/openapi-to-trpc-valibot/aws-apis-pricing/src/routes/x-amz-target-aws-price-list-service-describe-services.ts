import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeServicesResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPriceListServiceDescribeServicesRouter = t.router({
  postXAmzTargetAWSPriceListServiceDescribeServices: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          ServiceCode: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The code for the service whose information you want to retrieve, such as <code>AmazonEC2</code>. You can use the <code>ServiceCode</code> to filter the results in a <code>GetProducts</code> call. To retrieve a list of all services, leave this blank.',
              ),
            ),
          ]),
          FormatVersion: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The format version that you want the response to be in.</p> <p>Valid values are: <code>aws_v1</code> </p>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeServicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

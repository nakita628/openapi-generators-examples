import { os } from '@orpc/server'
import * as z from 'zod'
import { FiltersSchema, GetProductsResponseSchema, StringSchema } from '../components'

export const postXAmzTargetAWSPriceListServiceGetProducts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPriceListService.GetProducts',
    description: 'Returns a list of all products that match the filter criteria.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ServiceCode: z.intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The code for the service whose products you want to retrieve. ' }),
      ),
      Filters: z
        .intersection(
          FiltersSchema,
          z
            .any()
            .meta({
              description:
                'The list of filters that limit the returned products. only products that match all filters are returned.',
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
  .output(GetProductsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

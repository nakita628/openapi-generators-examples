import { os } from '@orpc/server'
import { type } from 'arktype'
import { FiltersSchema, GetProductsResponseSchema, StringSchema } from '../components'

export const postXAmzTargetAWSPriceListServiceGetProducts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPriceListService.GetProducts',
    description: 'Returns a list of all products that match the filter criteria.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ServiceCode: type(StringSchema).and(
        type('unknown').describe('The code for the service whose products you want to retrieve. '),
      ),
      'Filters?': type(FiltersSchema).and(
        type('unknown').describe(
          'The list of filters that limit the returned products. only products that match all filters are returned.',
        ),
      ),
      'FormatVersion?': type(StringSchema).and(
        type('unknown').describe(
          '<p>The format version that you want the response to be in.</p> <p>Valid values are: <code>aws_v1</code> </p>',
        ),
      ),
    }),
  )
  .output(GetProductsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

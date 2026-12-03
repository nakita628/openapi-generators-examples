import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FiltersSchema, GetProductsResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPriceListServiceGetProductsRouter = t.router({
  postXAmzTargetAWSPriceListServiceGetProducts: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ServiceCode: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The code for the service whose products you want to retrieve. '),
          ),
        ]),
        Filters: v.optional(
          v.intersect([
            FiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'The list of filters that limit the returned products. only products that match all filters are returned.',
              ),
            ),
          ]),
        ),
        FormatVersion: v.optional(
          v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The format version that you want the response to be in.</p> <p>Valid values are: <code>aws_v1</code> </p>',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(GetProductsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

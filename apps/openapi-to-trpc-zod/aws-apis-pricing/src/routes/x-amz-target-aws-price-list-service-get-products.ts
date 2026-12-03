import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FiltersSchema, GetProductsResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPriceListServiceGetProductsRouter = t.router({
  postXAmzTargetAWSPriceListServiceGetProducts: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServiceCode: z.intersection(
          StringSchema,
          z
            .any()
            .meta({
              description: 'The code for the service whose products you want to retrieve. ',
            }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

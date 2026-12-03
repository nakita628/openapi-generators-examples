import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetAttributeValuesResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPriceListServiceGetAttributeValuesRouter = t.router({
  postXAmzTargetAWSPriceListServiceGetAttributeValues: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ServiceCode: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The service code for the service whose attributes you want to retrieve. For example, if you want the retrieve an EC2 attribute, use <code>AmazonEC2</code>.',
            ),
          ),
        ]),
        AttributeName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the attribute that you want to retrieve the values for, such as <code>volumeType</code>.',
            ),
          ),
        ]),
      }),
    )
    .output(GetAttributeValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

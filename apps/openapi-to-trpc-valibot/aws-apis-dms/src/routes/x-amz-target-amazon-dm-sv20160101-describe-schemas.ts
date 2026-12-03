import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeSchemasResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeSchemasRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeSchemas: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        EndpointArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
            ),
          ),
        ]),
      }),
    )
    .output(DescribeSchemasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

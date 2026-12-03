import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeSchemasResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeSchemasRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeSchemas: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        EndpointArn: z.intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
            }),
        ),
      }),
    )
    .output(DescribeSchemasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

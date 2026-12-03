import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeActivationsFilterListSchema, DescribeActivationsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeActivationsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeActivations: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            DescribeActivationsFilterListSchema,
            z.any().meta({ description: 'A filter to view information about your activations.' }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeActivationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

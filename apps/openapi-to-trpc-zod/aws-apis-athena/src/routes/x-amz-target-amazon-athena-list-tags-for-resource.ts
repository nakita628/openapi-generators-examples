import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AmazonResourceNameSchema, ListTagsForResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListTagsForResourceRouter = t.router({
  postXAmzTargetAmazonAthenaListTagsForResource: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceARN: z.intersection(
          AmazonResourceNameSchema,
          z.any().meta({ description: 'Lists the tags for the resource with the specified ARN.' }),
        ),
      }),
    )
    .output(ListTagsForResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

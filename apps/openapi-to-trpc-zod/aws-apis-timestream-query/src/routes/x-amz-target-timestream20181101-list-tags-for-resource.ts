import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AmazonResourceNameSchema, ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ListTagsForResourceRouter = t.router({
  postXAmzTargetTimestream20181101ListTagsForResource: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceARN: z.intersection(
          AmazonResourceNameSchema,
          z
            .any()
            .meta({
              description:
                'The Timestream resource with tags to be listed. This value is an Amazon Resource Name (ARN).',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

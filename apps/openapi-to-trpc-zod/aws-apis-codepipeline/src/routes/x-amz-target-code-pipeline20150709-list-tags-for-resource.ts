import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTagsForResourceOutputSchema, ResourceArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709ListTagsForResourceRouter = t.router({
  postXAmzTargetCodePipeline20150709ListTagsForResource: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceArn: z.intersection(
          ResourceArnSchema,
          z
            .any()
            .meta({
              description: 'The Amazon Resource Name (ARN) of the resource to get tags for.',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

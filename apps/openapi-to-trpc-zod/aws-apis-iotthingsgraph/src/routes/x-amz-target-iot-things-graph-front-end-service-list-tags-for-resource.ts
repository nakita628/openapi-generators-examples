import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTagsForResourceResponseSchema, ResourceArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceListTagsForResourceRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceListTagsForResource: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceArn: z.intersection(
          ResourceArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the resource whose tags are to be returned.',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

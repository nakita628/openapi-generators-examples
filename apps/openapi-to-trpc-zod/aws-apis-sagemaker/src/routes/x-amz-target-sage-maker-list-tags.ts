import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTagsOutputSchema, ResourceArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListTagsRouter = t.router({
  postXAmzTargetSageMakerListTags: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceArn: z.intersection(
          ResourceArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the resource whose tags you want to retrieve.',
            }),
        ),
      }),
    )
    .output(ListTagsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTagsOutputSchema, ResourceArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListTagsRouter = t.router({
  postXAmzTargetSageMakerListTags: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResourceArn: v.intersect([
          ResourceArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the resource whose tags you want to retrieve.',
            ),
          ),
        ]),
      }),
    )
    .output(ListTagsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

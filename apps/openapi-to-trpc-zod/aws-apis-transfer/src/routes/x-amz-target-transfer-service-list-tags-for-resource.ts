import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListTagsForResourceRouter = t.router({
  postXAmzTargetTransferServiceListTagsForResource: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Arn: z.intersection(
          ArnSchema,
          z
            .any()
            .meta({
              description:
                'Requests the tags associated with a particular Amazon Resource Name (ARN). An ARN is an identifier for a specific Amazon Web Services resource, such as a server, user, or role.',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

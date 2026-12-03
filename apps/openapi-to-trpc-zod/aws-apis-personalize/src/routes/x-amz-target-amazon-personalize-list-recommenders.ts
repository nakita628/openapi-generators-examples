import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, ListRecommendersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListRecommendersRouter = t.router({
  postXAmzTargetAmazonPersonalizeListRecommenders: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        datasetGroupArn: z
          .intersection(
            ArnSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the Domain dataset group to list the recommenders for. When a Domain dataset group is not specified, all the recommenders associated with the account are listed.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListRecommendersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

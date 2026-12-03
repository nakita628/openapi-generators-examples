import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, ListSolutionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListSolutionsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListSolutions: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        datasetGroupArn: z
          .intersection(
            ArnSchema,
            z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset group.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListSolutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

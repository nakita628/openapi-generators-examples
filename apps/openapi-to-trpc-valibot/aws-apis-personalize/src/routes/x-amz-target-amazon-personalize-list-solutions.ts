import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArnSchema, ListSolutionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListSolutionsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListSolutions: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          datasetGroupArn: v.intersect([
            ArnSchema,
            v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset group.')),
          ]),
        }),
      ),
    )
    .output(ListSolutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

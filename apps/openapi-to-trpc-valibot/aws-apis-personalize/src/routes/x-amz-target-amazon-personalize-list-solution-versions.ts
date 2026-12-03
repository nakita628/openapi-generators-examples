import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArnSchema, ListSolutionVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListSolutionVersionsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListSolutionVersions: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          solutionArn: v.intersect([
            ArnSchema,
            v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the solution.')),
          ]),
        }),
      ),
    )
    .output(ListSolutionVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

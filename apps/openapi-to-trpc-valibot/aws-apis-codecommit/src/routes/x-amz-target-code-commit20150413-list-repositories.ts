import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListRepositoriesOutputSchema, OrderEnumSchema, SortByEnumSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListRepositoriesRouter = t.router({
  postXAmzTargetCodeCommit20150413ListRepositories: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.string(),
          sortBy: v.intersect([
            SortByEnumSchema,
            v.pipe(
              v.any(),
              v.description(
                'The criteria used to sort the results of a list repositories operation.',
              ),
            ),
          ]),
          order: v.intersect([
            OrderEnumSchema,
            v.pipe(
              v.any(),
              v.description(
                'The order in which to sort the results of a list repositories operation.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListRepositoriesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

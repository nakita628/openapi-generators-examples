import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListRepositoriesOutputSchema, OrderEnumSchema, SortByEnumSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListRepositoriesRouter = t.router({
  postXAmzTargetCodeCommit20150413ListRepositories: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        sortBy: z
          .intersection(
            SortByEnumSchema,
            z
              .any()
              .meta({
                description:
                  'The criteria used to sort the results of a list repositories operation.',
              }),
          )
          .exactOptional(),
        order: z
          .intersection(
            OrderEnumSchema,
            z
              .any()
              .meta({
                description:
                  'The order in which to sort the results of a list repositories operation.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListRepositoriesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

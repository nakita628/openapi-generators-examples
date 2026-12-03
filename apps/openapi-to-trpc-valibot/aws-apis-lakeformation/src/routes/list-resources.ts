import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterConditionSchema, ListResourcesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListResourcesRouter = t.router({
  postListResources: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          FilterConditionList: v.pipe(
            v.pipe(v.array(FilterConditionSchema), v.minLength(1), v.maxLength(20)),
            v.description(
              'Any applicable row-level and/or column-level filtering conditions for the resources.',
            ),
          ),
        }),
      ),
    )
    .output(ListResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

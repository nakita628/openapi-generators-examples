import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListEventTypesFilterSchema, ListEventTypesResultSchema } from '../components'

const t = initTRPC.create()

export const listEventTypesRouter = t.router({
  postListEventTypes: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.pipe(
            v.array(ListEventTypesFilterSchema),
            v.description('The filters to use to return information by service or resource type.'),
          ),
        }),
      ),
    )
    .output(ListEventTypesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterListSchema, SearchSkillGroupsResponseSchema, SortListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSearchSkillGroupsRouter = t.router({
  postXAmzTargetAlexaForBusinessSearchSkillGroups: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            FilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The filters to use to list a specified set of skill groups. The supported filter key is SkillGroupName. ',
              ),
            ),
          ]),
          SortCriteria: v.intersect([
            SortListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The sort order to use in listing the specified set of skill groups. The supported sort key is SkillGroupName. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(SearchSkillGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

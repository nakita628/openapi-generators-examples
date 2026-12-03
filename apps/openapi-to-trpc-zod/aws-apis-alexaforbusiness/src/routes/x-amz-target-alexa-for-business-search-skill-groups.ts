import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterListSchema, SearchSkillGroupsResponseSchema, SortListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSearchSkillGroupsRouter = t.router({
  postXAmzTargetAlexaForBusinessSearchSkillGroups: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  'The filters to use to list a specified set of skill groups. The supported filter key is SkillGroupName. ',
              }),
          )
          .exactOptional(),
        SortCriteria: z
          .intersection(
            SortListSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order to use in listing the specified set of skill groups. The supported sort key is SkillGroupName. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchSkillGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

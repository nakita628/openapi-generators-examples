import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterListSchema, SearchProfilesResponseSchema, SortListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSearchProfilesRouter = t.router({
  postXAmzTargetAlexaForBusinessSearchProfiles: t.procedure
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
                  'The filters to use to list a specified set of room profiles. Supported filter keys are ProfileName and Address. Required. ',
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
                  'The sort order to use in listing the specified set of room profiles. Supported sort keys are ProfileName and Address.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchProfilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DomainIdSchema,
  ListUserProfilesResponseSchema,
  SortOrderSchema,
  UserProfileNameSchema,
  UserProfileSortKeySchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListUserProfilesRouter = t.router({
  postXAmzTargetSageMakerListUserProfiles: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description('The sort order for the results. The default is Ascending.'),
            ),
          ]),
          SortBy: v.intersect([
            UserProfileSortKeySchema,
            v.pipe(
              v.any(),
              v.description(
                'The parameter by which to sort the results. The default is CreationTime.',
              ),
            ),
          ]),
          DomainIdEquals: v.intersect([
            DomainIdSchema,
            v.pipe(v.any(), v.description('A parameter by which to filter the results.')),
          ]),
          UserProfileNameContains: v.intersect([
            UserProfileNameSchema,
            v.pipe(v.any(), v.description('A parameter by which to filter the results.')),
          ]),
        }),
      ),
    )
    .output(ListUserProfilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AppSortKeySchema,
  DomainIdSchema,
  ListAppsResponseSchema,
  SortOrderSchema,
  SpaceNameSchema,
  UserProfileNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListAppsRouter = t.router({
  postXAmzTargetSageMakerListApps: t.procedure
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
            AppSortKeySchema,
            v.pipe(
              v.any(),
              v.description(
                'The parameter by which to sort the results. The default is CreationTime.',
              ),
            ),
          ]),
          DomainIdEquals: v.intersect([
            DomainIdSchema,
            v.pipe(v.any(), v.description('A parameter to search for the domain ID.')),
          ]),
          UserProfileNameEquals: v.intersect([
            UserProfileNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'A parameter to search by user profile name. If <code>SpaceNameEquals</code> is set, then this value cannot be set.',
              ),
            ),
          ]),
          SpaceNameEquals: v.intersect([
            SpaceNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'A parameter to search by space name. If <code>UserProfileNameEquals</code> is set, then this value cannot be set.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListAppsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

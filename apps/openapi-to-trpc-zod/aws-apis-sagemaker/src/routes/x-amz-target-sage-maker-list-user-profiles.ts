import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({ description: 'The sort order for the results. The default is Ascending.' }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            UserProfileSortKeySchema,
            z
              .any()
              .meta({
                description:
                  'The parameter by which to sort the results. The default is CreationTime.',
              }),
          )
          .exactOptional(),
        DomainIdEquals: z
          .intersection(
            DomainIdSchema,
            z.any().meta({ description: 'A parameter by which to filter the results.' }),
          )
          .exactOptional(),
        UserProfileNameContains: z
          .intersection(
            UserProfileNameSchema,
            z.any().meta({ description: 'A parameter by which to filter the results.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListUserProfilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

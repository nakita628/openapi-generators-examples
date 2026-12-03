import { os } from '@orpc/server'
import * as z from 'zod'
import {
  InclusionProtectionGroupFiltersSchema,
  ListProtectionGroupsResponseSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616ListProtectionGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.ListProtectionGroups',
    description:
      'Retrieves <a>ProtectionGroup</a> objects for the account. You can retrieve all protection groups or you can provide filtering criteria and retrieve just the subset of protection groups that match the criteria. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      InclusionFilters: z
        .intersection(
          InclusionProtectionGroupFiltersSchema,
          z
            .any()
            .meta({
              description:
                'Narrows the set of protection groups that the call retrieves. You can retrieve a single protection group by its name and you can retrieve all protection groups that are configured with specific pattern or aggregation settings. You can provide up to one criteria per filter type. Shield Advanced returns the protection groups that exactly match all of the search criteria that you provide.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListProtectionGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

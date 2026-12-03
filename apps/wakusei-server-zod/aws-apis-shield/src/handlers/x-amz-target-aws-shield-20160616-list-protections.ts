import { os } from '@orpc/server'
import * as z from 'zod'
import { InclusionProtectionFiltersSchema, ListProtectionsResponseSchema } from '../components'

export const postXAmzTargetAWSShield20160616ListProtections = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.ListProtections',
    description:
      'Retrieves <a>Protection</a> objects for the account. You can retrieve all protections or you can provide filtering criteria and retrieve just the subset of protections that match the criteria. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      InclusionFilters: z
        .intersection(
          InclusionProtectionFiltersSchema,
          z
            .any()
            .meta({
              description:
                'Narrows the set of protections that the call retrieves. You can retrieve a single protection by providing its name or the ARN (Amazon Resource Name) of its protected resource. You can also retrieve all protections for a specific resource type. You can provide up to one criteria per filter type. Shield Advanced returns protections that exactly match all of the filter criteria that you provide.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListProtectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

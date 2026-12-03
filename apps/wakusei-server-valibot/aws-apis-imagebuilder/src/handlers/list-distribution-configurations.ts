import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, ListDistributionConfigurationsResponseSchema } from '../components'

export const postListDistributionConfigurations = os
  .route({
    method: 'POST',
    path: '/ListDistributionConfigurations',
    description: 'Returns a list of distribution configurations.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
          v.description('You can filter on <code>name</code> to streamline results.'),
        ),
      ),
    }),
  )
  .output(ListDistributionConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, ListDistributionConfigurationsResponseSchema } from '../components'

export const postListDistributionConfigurations = os
  .route({
    method: 'POST',
    path: '/ListDistributionConfigurations',
    description: 'Returns a list of distribution configurations.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filters: z
        .array(FilterSchema)
        .min(1)
        .max(10)
        .meta({ description: 'You can filter on <code>name</code> to streamline results.' })
        .exactOptional(),
    }),
  )
  .output(ListDistributionConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, ListInfrastructureConfigurationsResponseSchema } from '../components'

export const postListInfrastructureConfigurations = os
  .route({
    method: 'POST',
    path: '/ListInfrastructureConfigurations',
    description: 'Returns a list of infrastructure configurations.',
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
  .output(ListInfrastructureConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

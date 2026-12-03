import { os } from '@orpc/server'
import * as z from 'zod'
import {
  FilterConditionsSchema,
  ListDomainsResponseSchema,
  SortConditionSchema,
} from '../components'

export const postXAmzTargetRoute53DomainsV20140515ListDomains = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.ListDomains',
    description:
      'This operation returns all the domain names registered with Amazon Route 53 for the current Amazon Web Services account if no filtering conditions are used.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxItems: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      FilterConditions: z
        .intersection(
          FilterConditionsSchema,
          z
            .any()
            .meta({
              description:
                'A complex type that contains information about the filters applied during the <code>ListDomains</code> request. The filter conditions can include domain name and domain expiration.',
            }),
        )
        .exactOptional(),
      SortCondition: z
        .intersection(
          SortConditionSchema,
          z
            .any()
            .meta({
              description:
                'A complex type that contains information about the requested ordering of domains in the returned list.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

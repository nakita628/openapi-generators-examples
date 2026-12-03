import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxItems?': type('string'),
      'Marker?': type('string'),
      'FilterConditions?': type(FilterConditionsSchema).and(
        type('unknown').describe(
          'A complex type that contains information about the filters applied during the <code>ListDomains</code> request. The filter conditions can include domain name and domain expiration.',
        ),
      ),
      'SortCondition?': type(SortConditionSchema).and(
        type('unknown').describe(
          'A complex type that contains information about the requested ordering of domains in the returned list.',
        ),
      ),
    }),
  )
  .output(ListDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

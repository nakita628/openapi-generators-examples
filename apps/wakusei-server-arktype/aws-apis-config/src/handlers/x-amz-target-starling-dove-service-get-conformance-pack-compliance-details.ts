import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ConformancePackEvaluationFiltersSchema,
  ConformancePackNameSchema,
  GetConformancePackComplianceDetailsResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceGetConformancePackComplianceDetails = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceDetails',
    description:
      'Returns compliance details of a conformance pack for all Amazon Web Services resources that are monitered by conformance pack.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      ConformancePackName: type(ConformancePackNameSchema).and(
        type('unknown').describe('Name of the conformance pack.'),
      ),
      'Filters?': type(ConformancePackEvaluationFiltersSchema).and(
        type('unknown').describe('A <code>ConformancePackEvaluationFilters</code> object.'),
      ),
    }),
  )
  .output(GetConformancePackComplianceDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

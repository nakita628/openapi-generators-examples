import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ConformancePackName: v.intersect([
        ConformancePackNameSchema,
        v.pipe(v.any(), v.description('Name of the conformance pack.')),
      ]),
      Filters: v.optional(
        v.intersect([
          ConformancePackEvaluationFiltersSchema,
          v.pipe(v.any(), v.description('A <code>ConformancePackEvaluationFilters</code> object.')),
        ]),
      ),
    }),
  )
  .output(GetConformancePackComplianceDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

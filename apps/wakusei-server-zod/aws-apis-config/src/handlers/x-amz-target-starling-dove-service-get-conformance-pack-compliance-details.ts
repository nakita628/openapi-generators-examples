import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ConformancePackName: z.intersection(
        ConformancePackNameSchema,
        z.any().meta({ description: 'Name of the conformance pack.' }),
      ),
      Filters: z
        .intersection(
          ConformancePackEvaluationFiltersSchema,
          z.any().meta({ description: 'A <code>ConformancePackEvaluationFilters</code> object.' }),
        )
        .exactOptional(),
    }),
  )
  .output(GetConformancePackComplianceDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

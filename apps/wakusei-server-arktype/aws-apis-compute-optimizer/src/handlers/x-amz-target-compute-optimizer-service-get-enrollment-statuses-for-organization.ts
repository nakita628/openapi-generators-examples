import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EnrollmentFiltersSchema,
  GetEnrollmentStatusesForOrganizationResponseSchema,
} from '../components'

export const postXAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization',
    description:
      '<p>Returns the Compute Optimizer enrollment (opt-in) status of organization member accounts, if your account is an organization management account.</p> <p>To get the enrollment status of standalone accounts, use the <a>GetEnrollmentStatus</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filters?': type(EnrollmentFiltersSchema).and(
        type('unknown').describe(
          'An array of objects to specify a filter that returns a more specific list of account enrollment statuses.',
        ),
      ),
    }),
  )
  .output(GetEnrollmentStatusesForOrganizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

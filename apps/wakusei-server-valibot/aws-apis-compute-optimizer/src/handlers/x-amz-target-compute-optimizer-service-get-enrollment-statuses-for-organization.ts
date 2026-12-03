import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.optional(
        v.intersect([
          EnrollmentFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of objects to specify a filter that returns a more specific list of account enrollment statuses.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(GetEnrollmentStatusesForOrganizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

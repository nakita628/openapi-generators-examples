import { os } from '@orpc/server'
import { GetEnrollmentStatusRequestSchema, GetEnrollmentStatusResponseSchema } from '../components'

export const postXAmzTargetComputeOptimizerServiceGetEnrollmentStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus',
    description:
      '<p>Returns the enrollment (opt in) status of an account to the Compute Optimizer service.</p> <p>If the account is the management account of an organization, this action also confirms the enrollment status of member accounts of the organization. Use the <a>GetEnrollmentStatusesForOrganization</a> action to get detailed information about the enrollment status of member accounts of an organization.</p>',
    successDescription: 'Success',
  })
  .input(GetEnrollmentStatusRequestSchema)
  .output(GetEnrollmentStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import {
  DeleteRemediationExceptionsRequestSchema,
  DeleteRemediationExceptionsResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDeleteRemediationExceptions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DeleteRemediationExceptions',
    description:
      '<p>Deletes one or more remediation exceptions mentioned in the resource keys.</p> <note> <p>Config generates a remediation exception when a problem occurs executing a remediation action to a specific resource. Remediation exceptions blocks auto-remediation until the exception is cleared.</p> </note>',
    successDescription: 'Success',
  })
  .input(DeleteRemediationExceptionsRequestSchema)
  .output(DeleteRemediationExceptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

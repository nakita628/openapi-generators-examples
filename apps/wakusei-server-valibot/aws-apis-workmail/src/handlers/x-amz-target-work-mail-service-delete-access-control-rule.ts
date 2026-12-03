import { os } from '@orpc/server'
import {
  DeleteAccessControlRuleRequestSchema,
  DeleteAccessControlRuleResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceDeleteAccessControlRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DeleteAccessControlRule',
    description:
      '<p>Deletes an access control rule for the specified WorkMail organization.</p> <note> <p>Deleting already deleted and non-existing rules does not produce an error. In those cases, the service sends back an HTTP 200 response with an empty HTTP body.</p> </note>',
    successDescription: 'Success',
  })
  .input(DeleteAccessControlRuleRequestSchema)
  .output(DeleteAccessControlRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

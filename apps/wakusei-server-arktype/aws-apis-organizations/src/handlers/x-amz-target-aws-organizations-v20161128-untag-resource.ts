import { os } from '@orpc/server'
import { UntagResourceRequestSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128UntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.UntagResource',
    description:
      "<p>Removes any tags with the specified keys from the specified resource.</p> <p>You can attach tags to the following resources in Organizations.</p> <ul> <li> <p>Amazon Web Services account</p> </li> <li> <p>Organization root</p> </li> <li> <p>Organizational unit (OU)</p> </li> <li> <p>Policy (any type)</p> </li> </ul> <p>This operation can be called only from the organization's management account.</p>",
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { MoveAccountRequestSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128MoveAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount',
    description:
      "<p>Moves an account from its current source parent root or organizational unit (OU) to the specified destination parent root or OU.</p> <p>This operation can be called only from the organization's management account.</p>",
    successDescription: 'Success',
  })
  .input(MoveAccountRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

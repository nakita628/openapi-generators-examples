import { os } from '@orpc/server'
import { OperationSchema } from '../components'

export const postIamOrganizationPolicyReset = os
  .route({
    method: 'POST',
    path: '/iam-organization-policy:reset',
    tags: ['organization-policy'],
    summary: 'Reset IAM Organization Policy',
    successDescription: '200',
  })
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

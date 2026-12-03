import { os } from '@orpc/server'
import { IamPolicySchema, OperationSchema } from '../components'

export const getIamOrganizationPolicy = os
  .route({
    method: 'GET',
    path: '/iam-organization-policy',
    tags: ['organization-policy'],
    summary: 'Retrieve IAM Organization Policy',
    successDescription: '200',
  })
  .output(IamPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIamOrganizationPolicy = os
  .route({
    method: 'PUT',
    path: '/iam-organization-policy',
    tags: ['organization-policy'],
    summary: 'Update IAM Organization Policy',
    successDescription: '200',
  })
  .input(IamPolicySchema)
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

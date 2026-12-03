import { os } from '@orpc/server'
import { GetOperationDetailRequestSchema, GetOperationDetailResponseSchema } from '../components'

export const postXAmzTargetRoute53DomainsV20140515GetOperationDetail = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail',
    description: 'This operation returns the current status of an operation that is not completed.',
    successDescription: 'Success',
  })
  .input(GetOperationDetailRequestSchema)
  .output(GetOperationDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

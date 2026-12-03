import { os } from '@orpc/server'
import {
  DescribeAccountAttributesRequestSchema,
  DescribeAccountAttributesResponseSchema,
} from '../components'

export const postXAmzTargetOpsWorksCMV20161101DescribeAccountAttributes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes',
    description:
      '<p> Describes your OpsWorks-CM account attributes. </p> <p> This operation is synchronous. </p>',
    successDescription: 'Success',
  })
  .input(DescribeAccountAttributesRequestSchema)
  .output(DescribeAccountAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import {
  DescribeAccountAttributesMessageSchema,
  DescribeAccountAttributesResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeAccountAttributes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes',
    description:
      "<p>Lists all of the DMS attributes for a customer account. These attributes include DMS quotas for the account and a unique account identifier in a particular DMS region. DMS quotas include a list of resource quotas supported by the account, such as the number of replication instances allowed. The description for each resource quota, includes the quota name, current usage toward that quota, and the quota's maximum value. DMS uses the unique account identifier to name each artifact used by DMS in the given region.</p> <p>This command does not take any parameters.</p>",
    successDescription: 'Success',
  })
  .input(DescribeAccountAttributesMessageSchema)
  .output(DescribeAccountAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

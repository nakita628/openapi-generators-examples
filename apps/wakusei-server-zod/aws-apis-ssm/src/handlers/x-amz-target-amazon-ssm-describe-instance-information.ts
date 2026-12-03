import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeInstanceInformationResultSchema,
  InstanceInformationFilterListSchema,
  InstanceInformationStringFilterListSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeInstanceInformation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeInstanceInformation',
    description:
      "<p>Provides information about one or more of your managed nodes, including the operating system platform, SSM Agent version, association status, and IP address. This operation does not return information for nodes that are either Stopped or Terminated.</p> <p>If you specify one or more node IDs, the operation returns information for those managed nodes. If you don't specify node IDs, it returns information for all your managed nodes. If you specify a node ID that isn't valid or a node that you don't own, you receive an error.</p> <note> <p>The <code>IamRole</code> field returned for this API operation is the Identity and Access Management (IAM) role assigned to on-premises managed nodes. This operation does not return the IAM role for EC2 instances.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      InstanceInformationFilterList: z
        .intersection(
          InstanceInformationFilterListSchema,
          z
            .any()
            .meta({
              description:
                "<p>This is a legacy method. We recommend that you don't use this method. Instead, use the <code>Filters</code> data type. <code>Filters</code> enables you to return node information by filtering based on tags applied to managed nodes.</p> <note> <p>Attempting to use <code>InstanceInformationFilterList</code> and <code>Filters</code> leads to an exception error. </p> </note>",
            }),
        )
        .exactOptional(),
      Filters: z
        .intersection(
          InstanceInformationStringFilterListSchema,
          z
            .any()
            .meta({
              description:
                "One or more filters. Use a filter to return a more specific list of managed nodes. You can filter based on tags applied to your managed nodes. Tag filters can't be combined with other filter types. Use this <code>Filters</code> data type instead of <code>InstanceInformationFilterList</code>, which is deprecated.",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeInstanceInformationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

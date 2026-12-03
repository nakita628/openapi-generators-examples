import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const getActionCreateClusterSecurityGroup = os
  .route({
    method: 'GET',
    path: '/#Action=CreateClusterSecurityGroup',
    description:
      '<p>Creates a new Amazon Redshift security group. You use security groups to control access to non-VPC clusters.</p> <p> For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterSecurityGroupName: z.string().max(2147483647),
      Description: z.string().max(2147483647),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('CreateClusterSecurityGroup'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateClusterSecurityGroup = os
  .route({
    method: 'POST',
    path: '/#Action=CreateClusterSecurityGroup',
    description:
      '<p>Creates a new Amazon Redshift security group. You use security groups to control access to non-VPC clusters.</p> <p> For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('CreateClusterSecurityGroup'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

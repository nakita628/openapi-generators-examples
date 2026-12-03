import { os } from '@orpc/server'
import { type } from 'arktype'
import { SecurityGroupIdSchema } from '../components'

export const getActionDescribeSecurityGroupReferences = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeSecurityGroupReferences',
    description:
      "[VPC only] Describes the VPCs on the other side of a VPC peering connection that are referencing the security groups you've specified in this request.",
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      GroupId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(SecurityGroupIdSchema).and('unknown')).array(),
      ),
      Action: type("'DescribeSecurityGroupReferences'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeSecurityGroupReferences = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeSecurityGroupReferences',
    description:
      "[VPC only] Describes the VPCs on the other side of a VPC peering connection that are referencing the security groups you've specified in this request.",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeSecurityGroupReferences'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
import { IpPermissionSchema, SecurityGroupRuleDescriptionSchema } from '../components'

export const getActionUpdateSecurityGroupRuleDescriptionsEgress = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateSecurityGroupRuleDescriptionsEgress',
    description:
      '[VPC only] Updates the description of an egress (outbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously. You can remove a description for a security group rule by omitting the description parameter in the request.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'GroupId?': type('string'),
      'GroupName?': type('string'),
      'IpPermissions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(IpPermissionSchema).and('unknown')).array(),
      ),
      'SecurityGroupRuleDescription?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(SecurityGroupRuleDescriptionSchema).and('unknown')).array(),
      ),
      Action: type("'UpdateSecurityGroupRuleDescriptionsEgress'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateSecurityGroupRuleDescriptionsEgress = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateSecurityGroupRuleDescriptionsEgress',
    description:
      '[VPC only] Updates the description of an egress (outbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously. You can remove a description for a security group rule by omitting the description parameter in the request.',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'UpdateSecurityGroupRuleDescriptionsEgress'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

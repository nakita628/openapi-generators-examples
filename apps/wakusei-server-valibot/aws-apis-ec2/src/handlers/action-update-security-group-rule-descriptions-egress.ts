import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      GroupId: v.optional(v.string()),
      GroupName: v.optional(v.string()),
      IpPermissions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([IpPermissionSchema, v.any()])),
        ),
      ),
      SecurityGroupRuleDescription: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([SecurityGroupRuleDescriptionSchema, v.any()])),
        ),
      ),
      Action: v.literal('UpdateSecurityGroupRuleDescriptionsEgress'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('UpdateSecurityGroupRuleDescriptionsEgress'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

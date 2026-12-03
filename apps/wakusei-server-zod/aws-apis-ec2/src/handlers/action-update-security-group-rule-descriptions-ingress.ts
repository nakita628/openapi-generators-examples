import { os } from '@orpc/server'
import * as z from 'zod'
import { IpPermissionSchema, SecurityGroupRuleDescriptionSchema } from '../components'

export const getActionUpdateSecurityGroupRuleDescriptionsIngress = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateSecurityGroupRuleDescriptionsIngress',
    description:
      'Updates the description of an ingress (inbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously. You can remove a description for a security group rule by omitting the description parameter in the request.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      GroupId: z.string().exactOptional(),
      GroupName: z.string().exactOptional(),
      IpPermissions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(IpPermissionSchema, z.any())),
        )
        .exactOptional(),
      SecurityGroupRuleDescription: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(SecurityGroupRuleDescriptionSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('UpdateSecurityGroupRuleDescriptionsIngress'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateSecurityGroupRuleDescriptionsIngress = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateSecurityGroupRuleDescriptionsIngress',
    description:
      'Updates the description of an ingress (inbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously. You can remove a description for a security group rule by omitting the description parameter in the request.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('UpdateSecurityGroupRuleDescriptionsIngress'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

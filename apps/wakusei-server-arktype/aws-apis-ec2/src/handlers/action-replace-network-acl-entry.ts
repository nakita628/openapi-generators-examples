import { os } from '@orpc/server'
import { type } from 'arktype'
import { IntegerSchema } from '../components'

export const getActionReplaceNetworkAclEntry = os
  .route({
    method: 'GET',
    path: '/#Action=ReplaceNetworkAclEntry',
    description:
      'Replaces an entry (rule) in a network ACL. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ACLs.html">Network ACLs</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'CidrBlock?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Egress: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Icmp?': type({
        'Code?': type(IntegerSchema).and(
          type('unknown').describe(
            'The ICMP code. A value of -1 means all codes for the specified ICMP type.',
          ),
        ),
        'Type?': type(IntegerSchema).and(
          type('unknown').describe('The ICMP type. A value of -1 means all types.'),
        ),
      }).describe('Describes the ICMP type and code.'),
      'Ipv6CidrBlock?': type('string'),
      NetworkAclId: type('string'),
      'PortRange?': type({
        'From?': type(IntegerSchema).and(type('unknown').describe('The first port in the range.')),
        'To?': type(IntegerSchema).and(type('unknown').describe('The last port in the range.')),
      }).describe('Describes a range of ports.'),
      Protocol: type('string'),
      RuleAction: type("'allow' | 'deny'"),
      RuleNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: type("'ReplaceNetworkAclEntry'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionReplaceNetworkAclEntry = os
  .route({
    method: 'POST',
    path: '/#Action=ReplaceNetworkAclEntry',
    description:
      'Replaces an entry (rule) in a network ACL. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ACLs.html">Network ACLs</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ReplaceNetworkAclEntry'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

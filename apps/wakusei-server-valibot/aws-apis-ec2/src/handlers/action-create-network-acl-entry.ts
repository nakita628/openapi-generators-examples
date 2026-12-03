import { os } from '@orpc/server'
import * as v from 'valibot'
import { IntegerSchema } from '../components'

export const getActionCreateNetworkAclEntry = os
  .route({
    method: 'GET',
    path: '/#Action=CreateNetworkAclEntry',
    description:
      '<p>Creates an entry (a rule) in a network ACL with the specified rule number. Each network ACL has a set of numbered ingress rules and a separate set of numbered egress rules. When determining whether a packet should be allowed in or out of a subnet associated with the ACL, we process the entries in the ACL according to the rule numbers, in ascending order. Each network ACL has a set of ingress rules and a separate set of egress rules.</p> <p>We recommend that you leave room between the rule numbers (for example, 100, 110, 120, ...), and not number them one right after the other (for example, 101, 102, 103, ...). This makes it easier to add a rule between existing ones without having to renumber the rules.</p> <p>After you add an entry, you can\'t modify it; you must either replace it, or create an entry and delete the old one.</p> <p>For more information about network ACLs, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ACLs.html">Network ACLs</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CidrBlock: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Egress: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      Icmp: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Code: v.intersect([
                IntegerSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The ICMP code. A value of -1 means all codes for the specified ICMP type.',
                  ),
                ),
              ]),
              Type: v.intersect([
                IntegerSchema,
                v.pipe(v.any(), v.description('The ICMP type. A value of -1 means all types.')),
              ]),
            }),
          ),
          v.description('Describes the ICMP type and code.'),
        ),
      ),
      Ipv6CidrBlock: v.optional(v.string()),
      NetworkAclId: v.string(),
      PortRange: v.optional(
        v.pipe(
          v.partial(
            v.object({
              From: v.intersect([
                IntegerSchema,
                v.pipe(v.any(), v.description('The first port in the range.')),
              ]),
              To: v.intersect([
                IntegerSchema,
                v.pipe(v.any(), v.description('The last port in the range.')),
              ]),
            }),
          ),
          v.description('Describes a range of ports.'),
        ),
      ),
      Protocol: v.string(),
      RuleAction: v.picklist(['allow', 'deny']),
      RuleNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      Action: v.literal('CreateNetworkAclEntry'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateNetworkAclEntry = os
  .route({
    method: 'POST',
    path: '/#Action=CreateNetworkAclEntry',
    description:
      '<p>Creates an entry (a rule) in a network ACL with the specified rule number. Each network ACL has a set of numbered ingress rules and a separate set of numbered egress rules. When determining whether a packet should be allowed in or out of a subnet associated with the ACL, we process the entries in the ACL according to the rule numbers, in ascending order. Each network ACL has a set of ingress rules and a separate set of egress rules.</p> <p>We recommend that you leave room between the rule numbers (for example, 100, 110, 120, ...), and not number them one right after the other (for example, 101, 102, 103, ...). This makes it easier to add a rule between existing ones without having to renumber the rules.</p> <p>After you add an entry, you can\'t modify it; you must either replace it, or create an entry and delete the old one.</p> <p>For more information about network ACLs, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ACLs.html">Network ACLs</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('CreateNetworkAclEntry'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

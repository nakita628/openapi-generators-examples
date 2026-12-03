import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      CidrBlock: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Egress: z.stringbool(),
      Icmp: z
        .object({
          Code: z
            .intersection(
              IntegerSchema,
              z
                .any()
                .meta({
                  description:
                    'The ICMP code. A value of -1 means all codes for the specified ICMP type.',
                }),
            )
            .exactOptional(),
          Type: z
            .intersection(
              IntegerSchema,
              z.any().meta({ description: 'The ICMP type. A value of -1 means all types.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes the ICMP type and code.' })
        .exactOptional(),
      Ipv6CidrBlock: z.string().exactOptional(),
      NetworkAclId: z.string(),
      PortRange: z
        .object({
          From: z
            .intersection(
              IntegerSchema,
              z.any().meta({ description: 'The first port in the range.' }),
            )
            .exactOptional(),
          To: z
            .intersection(
              IntegerSchema,
              z.any().meta({ description: 'The last port in the range.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes a range of ports.' })
        .exactOptional(),
      Protocol: z.string(),
      RuleAction: z.enum(['allow', 'deny']),
      RuleNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      Action: z.literal('CreateNetworkAclEntry'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('CreateNetworkAclEntry'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

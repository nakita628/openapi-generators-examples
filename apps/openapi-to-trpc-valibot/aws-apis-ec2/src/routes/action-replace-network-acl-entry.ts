import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IntegerSchema } from '../components'

const t = initTRPC.create()

export const ActionReplaceNetworkAclEntryRouter = t.router({
  getActionReplaceNetworkAclEntry: t.procedure
    .input(
      v.object({
        CidrBlock: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Egress: v.boolean(),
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
        RuleNumber: v.pipe(v.number(), v.integer()),
        Action: v.literal('ReplaceNetworkAclEntry'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceNetworkAclEntry: t.procedure
    .input(
      v.object({ Action: v.literal('ReplaceNetworkAclEntry'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

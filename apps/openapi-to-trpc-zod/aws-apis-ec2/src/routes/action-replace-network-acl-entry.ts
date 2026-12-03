import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IntegerSchema } from '../components'

const t = initTRPC.create()

export const ActionReplaceNetworkAclEntryRouter = t.router({
  getActionReplaceNetworkAclEntry: t.procedure
    .input(
      z.object({
        CidrBlock: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Egress: z.boolean(),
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
        RuleNumber: z.int(),
        Action: z.literal('ReplaceNetworkAclEntry'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceNetworkAclEntry: t.procedure
    .input(
      z.object({ Action: z.literal('ReplaceNetworkAclEntry'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IntegerSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTrafficMirrorFilterRuleRouter = t.router({
  getActionCreateTrafficMirrorFilterRule: t.procedure
    .input(
      z.object({
        TrafficMirrorFilterId: z.string(),
        TrafficDirection: z.enum(['ingress', 'egress']),
        RuleNumber: z.int(),
        RuleAction: z.enum(['accept', 'reject']),
        DestinationPortRange: z
          .object({
            FromPort: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The first port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
                  }),
              )
              .exactOptional(),
            ToPort: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The last port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about the Traffic Mirror filter rule port range.' })
          .exactOptional(),
        SourcePortRange: z
          .object({
            FromPort: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The first port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
                  }),
              )
              .exactOptional(),
            ToPort: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The last port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about the Traffic Mirror filter rule port range.' })
          .exactOptional(),
        Protocol: z.int().exactOptional(),
        DestinationCidrBlock: z.string(),
        SourceCidrBlock: z.string(),
        Description: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('CreateTrafficMirrorFilterRule'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTrafficMirrorFilterRule: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateTrafficMirrorFilterRule'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

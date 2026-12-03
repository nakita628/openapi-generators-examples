import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IntegerSchema, TrafficMirrorFilterRuleFieldSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyTrafficMirrorFilterRuleRouter = t.router({
  getActionModifyTrafficMirrorFilterRule: t.procedure
    .input(
      z.object({
        TrafficMirrorFilterRuleId: z.string(),
        TrafficDirection: z.enum(['ingress', 'egress']).exactOptional(),
        RuleNumber: z.int().exactOptional(),
        RuleAction: z.enum(['accept', 'reject']).exactOptional(),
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
        DestinationCidrBlock: z.string().exactOptional(),
        SourceCidrBlock: z.string().exactOptional(),
        Description: z.string().exactOptional(),
        RemoveField: z.array(TrafficMirrorFilterRuleFieldSchema).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifyTrafficMirrorFilterRule'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyTrafficMirrorFilterRule: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyTrafficMirrorFilterRule'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

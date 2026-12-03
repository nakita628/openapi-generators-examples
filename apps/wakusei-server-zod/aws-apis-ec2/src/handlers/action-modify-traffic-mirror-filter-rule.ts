import { os } from '@orpc/server'
import * as z from 'zod'
import { IntegerSchema, TrafficMirrorFilterRuleFieldSchema } from '../components'

export const getActionModifyTrafficMirrorFilterRule = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyTrafficMirrorFilterRule',
    description:
      '<p>Modifies the specified Traffic Mirror rule.</p> <p> <code>DestinationCidrBlock</code> and <code>SourceCidrBlock</code> must both be an IPv4 range or an IPv6 range.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TrafficMirrorFilterRuleId: z.string(),
      TrafficDirection: z.enum(['ingress', 'egress']).exactOptional(),
      RuleNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
      Protocol: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      DestinationCidrBlock: z.string().exactOptional(),
      SourceCidrBlock: z.string().exactOptional(),
      Description: z.string().exactOptional(),
      RemoveField: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TrafficMirrorFilterRuleFieldSchema),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ModifyTrafficMirrorFilterRule'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyTrafficMirrorFilterRule = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyTrafficMirrorFilterRule',
    description:
      '<p>Modifies the specified Traffic Mirror rule.</p> <p> <code>DestinationCidrBlock</code> and <code>SourceCidrBlock</code> must both be an IPv4 range or an IPv6 range.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyTrafficMirrorFilterRule'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

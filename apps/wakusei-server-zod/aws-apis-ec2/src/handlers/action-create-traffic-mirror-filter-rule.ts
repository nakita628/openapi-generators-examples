import { os } from '@orpc/server'
import * as z from 'zod'
import { IntegerSchema } from '../components'

export const getActionCreateTrafficMirrorFilterRule = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTrafficMirrorFilterRule',
    description:
      '<p>Creates a Traffic Mirror filter rule.</p> <p>A Traffic Mirror rule defines the Traffic Mirror source traffic to mirror.</p> <p>You need the Traffic Mirror filter ID when you create the rule.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TrafficMirrorFilterId: z.string(),
      TrafficDirection: z.enum(['ingress', 'egress']),
      RuleNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
      Protocol: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      DestinationCidrBlock: z.string(),
      SourceCidrBlock: z.string(),
      Description: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      ClientToken: z.string().exactOptional(),
      Action: z.literal('CreateTrafficMirrorFilterRule'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTrafficMirrorFilterRule = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTrafficMirrorFilterRule',
    description:
      '<p>Creates a Traffic Mirror filter rule.</p> <p>A Traffic Mirror rule defines the Traffic Mirror source traffic to mirror.</p> <p>You need the Traffic Mirror filter ID when you create the rule.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CreateTrafficMirrorFilterRule'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

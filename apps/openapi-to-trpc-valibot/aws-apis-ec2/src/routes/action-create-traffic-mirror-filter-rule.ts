import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IntegerSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTrafficMirrorFilterRuleRouter = t.router({
  getActionCreateTrafficMirrorFilterRule: t.procedure
    .input(
      v.object({
        TrafficMirrorFilterId: v.string(),
        TrafficDirection: v.picklist(['ingress', 'egress']),
        RuleNumber: v.pipe(v.number(), v.integer()),
        RuleAction: v.picklist(['accept', 'reject']),
        DestinationPortRange: v.optional(
          v.pipe(
            v.partial(
              v.object({
                FromPort: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The first port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
                    ),
                  ),
                ]),
                ToPort: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The last port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Information about the Traffic Mirror filter rule port range.'),
          ),
        ),
        SourcePortRange: v.optional(
          v.pipe(
            v.partial(
              v.object({
                FromPort: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The first port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
                    ),
                  ),
                ]),
                ToPort: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The last port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Information about the Traffic Mirror filter rule port range.'),
          ),
        ),
        Protocol: v.optional(v.pipe(v.number(), v.integer())),
        DestinationCidrBlock: v.string(),
        SourceCidrBlock: v.string(),
        Description: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        ClientToken: v.optional(v.string()),
        Action: v.literal('CreateTrafficMirrorFilterRule'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTrafficMirrorFilterRule: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateTrafficMirrorFilterRule'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

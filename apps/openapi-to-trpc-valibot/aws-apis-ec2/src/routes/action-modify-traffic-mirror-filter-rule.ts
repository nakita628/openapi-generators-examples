import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IntegerSchema, TrafficMirrorFilterRuleFieldSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyTrafficMirrorFilterRuleRouter = t.router({
  getActionModifyTrafficMirrorFilterRule: t.procedure
    .input(
      v.object({
        TrafficMirrorFilterRuleId: v.string(),
        TrafficDirection: v.optional(v.picklist(['ingress', 'egress'])),
        RuleNumber: v.optional(v.pipe(v.number(), v.integer())),
        RuleAction: v.optional(v.picklist(['accept', 'reject'])),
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
        DestinationCidrBlock: v.optional(v.string()),
        SourceCidrBlock: v.optional(v.string()),
        Description: v.optional(v.string()),
        RemoveField: v.optional(v.array(TrafficMirrorFilterRuleFieldSchema)),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ModifyTrafficMirrorFilterRule'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyTrafficMirrorFilterRule: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyTrafficMirrorFilterRule'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

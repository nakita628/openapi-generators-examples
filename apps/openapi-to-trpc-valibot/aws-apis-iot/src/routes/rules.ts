import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ActionListSchema,
  ActionSchema,
  AwsIotSqlVersionSchema,
  DescriptionSchema,
  GetTopicRuleResponseSchema,
  IsDisabledSchema,
  ListTopicRulesResponseSchema,
  SQLSchema,
} from '../components'

const t = initTRPC.create()

export const rulesRouter = t.router({
  getRulesRuleName: t.procedure
    .input(
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(GetTopicRuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesRuleName: t.procedure
    .input(
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        topicRulePayload: v.pipe(
          v.partial(
            v.object({
              sql: v.intersect([
                SQLSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
                  ),
                ),
              ]),
              description: v.intersect([
                DescriptionSchema,
                v.pipe(v.any(), v.description('The description of the rule.')),
              ]),
              actions: v.intersect([
                ActionListSchema,
                v.pipe(v.any(), v.description('The actions associated with the rule.')),
              ]),
              ruleDisabled: v.intersect([
                IsDisabledSchema,
                v.pipe(v.any(), v.description('Specifies whether the rule is disabled.')),
              ]),
              awsIotSqlVersion: v.intersect([
                AwsIotSqlVersionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The version of the SQL rules engine to use when evaluating the rule.',
                  ),
                ),
              ]),
              errorAction: v.intersect([
                ActionSchema,
                v.pipe(v.any(), v.description('The action to take when an error occurs.')),
              ]),
            }),
          ),
          v.description('Describes a rule.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesRuleName: t.procedure
    .input(
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRulesRuleName: t.procedure
    .input(
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        topicRulePayload: v.pipe(
          v.partial(
            v.object({
              sql: v.intersect([
                SQLSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
                  ),
                ),
              ]),
              description: v.intersect([
                DescriptionSchema,
                v.pipe(v.any(), v.description('The description of the rule.')),
              ]),
              actions: v.intersect([
                ActionListSchema,
                v.pipe(v.any(), v.description('The actions associated with the rule.')),
              ]),
              ruleDisabled: v.intersect([
                IsDisabledSchema,
                v.pipe(v.any(), v.description('Specifies whether the rule is disabled.')),
              ]),
              awsIotSqlVersion: v.intersect([
                AwsIotSqlVersionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The version of the SQL rules engine to use when evaluating the rule.',
                  ),
                ),
              ]),
              errorAction: v.intersect([
                ActionSchema,
                v.pipe(v.any(), v.description('The action to take when an error occurs.')),
              ]),
            }),
          ),
          v.description('Describes a rule.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesRuleNameDisable: t.procedure
    .input(
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesRuleNameEnable: t.procedure
    .input(
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRules: t.procedure
    .input(
      v.partial(
        v.object({
          topic: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
          nextToken: v.string(),
          ruleDisabled: v.boolean(),
        }),
      ),
    )
    .output(ListTopicRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

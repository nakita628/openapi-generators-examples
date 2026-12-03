import { os } from '@orpc/server'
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

export const getRulesRuleName = os
  .route({
    method: 'GET',
    path: '/rules/{ruleName}',
    description:
      '<p>Gets information about the rule.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetTopicRule</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRulesRuleName = os
  .route({
    method: 'POST',
    path: '/rules/{ruleName}',
    description:
      '<p>Creates a rule. Creating rules is an administrator-level action. Any user who has permission to create rules will be able to access data processed by the rule.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateTopicRule</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRulesRuleName = os
  .route({
    method: 'DELETE',
    path: '/rules/{ruleName}',
    description:
      '<p>Deletes the rule.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteTopicRule</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRulesRuleName = os
  .route({
    method: 'PATCH',
    path: '/rules/{ruleName}',
    description:
      '<p>Replaces the rule. You must specify all parameters for the new rule. Creating rules is an administrator-level action. Any user who has permission to create rules will be able to access data processed by the rule.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ReplaceTopicRule</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRulesRuleNameDisable = os
  .route({
    method: 'POST',
    path: '/rules/{ruleName}/disable',
    description:
      '<p>Disables the rule.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DisableTopicRule</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRulesRuleNameEnable = os
  .route({
    method: 'POST',
    path: '/rules/{ruleName}/enable',
    description:
      '<p>Enables the rule.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">EnableTopicRule</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRules = os
  .route({
    method: 'GET',
    path: '/rules',
    description:
      '<p>Lists the rules for the specific topic.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListTopicRules</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      topic: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10000),
        ),
      ),
      nextToken: v.optional(v.string()),
      ruleDisabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ListTopicRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

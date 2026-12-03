import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ruleName: type('string')
        .and(/^[a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      ruleName: type('string')
        .and(/^[a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      topicRulePayload: type({
        'sql?': type(SQLSchema).and(
          type('unknown').describe(
            'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
          ),
        ),
        'description?': type(DescriptionSchema).and(
          type('unknown').describe('The description of the rule.'),
        ),
        'actions?': type(ActionListSchema).and(
          type('unknown').describe('The actions associated with the rule.'),
        ),
        'ruleDisabled?': type(IsDisabledSchema).and(
          type('unknown').describe('Specifies whether the rule is disabled.'),
        ),
        'awsIotSqlVersion?': type(AwsIotSqlVersionSchema).and(
          type('unknown').describe(
            'The version of the SQL rules engine to use when evaluating the rule.',
          ),
        ),
        'errorAction?': type(ActionSchema).and(
          type('unknown').describe('The action to take when an error occurs.'),
        ),
      }).describe('Describes a rule.'),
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
    type({
      ruleName: type('string')
        .and(/^[a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      ruleName: type('string')
        .and(/^[a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      topicRulePayload: type({
        'sql?': type(SQLSchema).and(
          type('unknown').describe(
            'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
          ),
        ),
        'description?': type(DescriptionSchema).and(
          type('unknown').describe('The description of the rule.'),
        ),
        'actions?': type(ActionListSchema).and(
          type('unknown').describe('The actions associated with the rule.'),
        ),
        'ruleDisabled?': type(IsDisabledSchema).and(
          type('unknown').describe('Specifies whether the rule is disabled.'),
        ),
        'awsIotSqlVersion?': type(AwsIotSqlVersionSchema).and(
          type('unknown').describe(
            'The version of the SQL rules engine to use when evaluating the rule.',
          ),
        ),
        'errorAction?': type(ActionSchema).and(
          type('unknown').describe('The action to take when an error occurs.'),
        ),
      }).describe('Describes a rule.'),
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
    type({
      ruleName: type('string')
        .and(/^[a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      ruleName: type('string')
        .and(/^[a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      'topic?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'nextToken?': type('string'),
      'ruleDisabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ListTopicRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

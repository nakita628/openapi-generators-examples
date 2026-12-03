import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ruleName: z
        .string()
        .regex(/^[a-zA-Z0-9_]+$/)
        .min(1)
        .max(128),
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
    z.object({
      ruleName: z
        .string()
        .regex(/^[a-zA-Z0-9_]+$/)
        .min(1)
        .max(128),
      topicRulePayload: z
        .object({
          sql: z
            .intersection(
              SQLSchema,
              z
                .any()
                .meta({
                  description:
                    'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
                }),
            )
            .exactOptional(),
          description: z
            .intersection(
              DescriptionSchema,
              z.any().meta({ description: 'The description of the rule.' }),
            )
            .exactOptional(),
          actions: z
            .intersection(
              ActionListSchema,
              z.any().meta({ description: 'The actions associated with the rule.' }),
            )
            .exactOptional(),
          ruleDisabled: z
            .intersection(
              IsDisabledSchema,
              z.any().meta({ description: 'Specifies whether the rule is disabled.' }),
            )
            .exactOptional(),
          awsIotSqlVersion: z
            .intersection(
              AwsIotSqlVersionSchema,
              z
                .any()
                .meta({
                  description:
                    'The version of the SQL rules engine to use when evaluating the rule.',
                }),
            )
            .exactOptional(),
          errorAction: z
            .intersection(
              ActionSchema,
              z.any().meta({ description: 'The action to take when an error occurs.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes a rule.' }),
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
    z.object({
      ruleName: z
        .string()
        .regex(/^[a-zA-Z0-9_]+$/)
        .min(1)
        .max(128),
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
    z.object({
      ruleName: z
        .string()
        .regex(/^[a-zA-Z0-9_]+$/)
        .min(1)
        .max(128),
      topicRulePayload: z
        .object({
          sql: z
            .intersection(
              SQLSchema,
              z
                .any()
                .meta({
                  description:
                    'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
                }),
            )
            .exactOptional(),
          description: z
            .intersection(
              DescriptionSchema,
              z.any().meta({ description: 'The description of the rule.' }),
            )
            .exactOptional(),
          actions: z
            .intersection(
              ActionListSchema,
              z.any().meta({ description: 'The actions associated with the rule.' }),
            )
            .exactOptional(),
          ruleDisabled: z
            .intersection(
              IsDisabledSchema,
              z.any().meta({ description: 'Specifies whether the rule is disabled.' }),
            )
            .exactOptional(),
          awsIotSqlVersion: z
            .intersection(
              AwsIotSqlVersionSchema,
              z
                .any()
                .meta({
                  description:
                    'The version of the SQL rules engine to use when evaluating the rule.',
                }),
            )
            .exactOptional(),
          errorAction: z
            .intersection(
              ActionSchema,
              z.any().meta({ description: 'The action to take when an error occurs.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes a rule.' }),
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
    z.object({
      ruleName: z
        .string()
        .regex(/^[a-zA-Z0-9_]+$/)
        .min(1)
        .max(128),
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
    z.object({
      ruleName: z
        .string()
        .regex(/^[a-zA-Z0-9_]+$/)
        .min(1)
        .max(128),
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
    z.object({
      topic: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10000),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      ruleDisabled: z.stringbool().exactOptional(),
    }),
  )
  .output(ListTopicRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

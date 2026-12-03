import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const rulesRouter = t.router({
  getRulesRuleName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesRuleName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesRuleName: t.procedure
    .input(
      z.object({
        ruleName: z
          .string()
          .regex(/^[a-zA-Z0-9_]+$/)
          .min(1)
          .max(128),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRulesRuleName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesRuleNameDisable: t.procedure
    .input(
      z.object({
        ruleName: z
          .string()
          .regex(/^[a-zA-Z0-9_]+$/)
          .min(1)
          .max(128),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesRuleNameEnable: t.procedure
    .input(
      z.object({
        ruleName: z
          .string()
          .regex(/^[a-zA-Z0-9_]+$/)
          .min(1)
          .max(128),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRules: t.procedure
    .input(
      z.object({
        topic: z.string().exactOptional(),
        maxResults: z.int().min(1).max(10000).exactOptional(),
        nextToken: z.string().exactOptional(),
        ruleDisabled: z.boolean().exactOptional(),
      }),
    )
    .output(ListTopicRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateRuleResponseSchema,
  DescribeRuleResponseSchema,
  EventSourceNameSchema,
  IntegrationAssociationIdSchema,
  ListRulesResponseSchema,
  RuleActionSchema,
} from '../components'

export const getRulesInstanceId = os
  .route({
    method: 'GET',
    path: '/rules/{InstanceId}',
    description: 'List all rules for the specified Amazon Connect instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceId: z.string().min(1).max(100),
      publishStatus: z.enum(['DRAFT', 'PUBLISHED']).exactOptional(),
      eventSourceName: z
        .enum([
          'OnPostCallAnalysisAvailable',
          'OnRealTimeCallAnalysisAvailable',
          'OnPostChatAnalysisAvailable',
          'OnZendeskTicketCreate',
          'OnZendeskTicketStatusUpdate',
          'OnSalesforceCaseCreate',
        ])
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRulesInstanceId = os
  .route({
    method: 'POST',
    path: '/rules/{InstanceId}',
    description:
      '<p>Creates a rule for the specified Amazon Connect instance.</p> <p>Use the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/connect-rules-language.html">Rules Function language</a> to code conditions for the rule. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceId: z.string().min(1).max(100),
      Name: z
        .string()
        .regex(/^[0-9a-zA-Z._-]+/)
        .min(1)
        .max(200)
        .meta({ description: 'A unique name for the rule.' }),
      TriggerEventSource: z
        .object({
          EventSourceName: z
            .intersection(
              EventSourceNameSchema,
              z.any().meta({ description: 'The name of the event source.' }),
            )
            .exactOptional(),
          IntegrationAssociationId: z
            .intersection(
              IntegrationAssociationIdSchema,
              z.any().meta({ description: 'The identifier for the integration association.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The name of the event source. This field is required if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
        }),
      Function: z.string().meta({ description: 'The conditions of the rule.' }),
      Actions: z
        .array(RuleActionSchema)
        .meta({ description: 'A list of actions to be run when the rule is triggered.' }),
      PublishStatus: z
        .enum(['DRAFT', 'PUBLISHED'])
        .meta({ description: 'The publish status of the rule.' }),
      ClientToken: z
        .string()
        .max(500)
        .meta({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRulesInstanceIdRuleId = os
  .route({
    method: 'GET',
    path: '/rules/{InstanceId}/{RuleId}',
    description: 'Describes a rule for the specified Amazon Connect instance.',
    successDescription: 'Success',
  })
  .input(z.object({ InstanceId: z.string().min(1).max(100), RuleId: z.string().min(1).max(256) }))
  .output(DescribeRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRulesInstanceIdRuleId = os
  .route({
    method: 'PUT',
    path: '/rules/{InstanceId}/{RuleId}',
    description:
      '<p>Updates a rule for the specified Amazon Connect instance.</p> <p>Use the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/connect-rules-language.html">Rules Function language</a> to code conditions for the rule. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      RuleId: z.string().min(1).max(256),
      InstanceId: z.string().min(1).max(100),
      Name: z
        .string()
        .regex(/^[0-9a-zA-Z._-]+/)
        .min(1)
        .max(200)
        .meta({
          description:
            'The name of the rule. You can change the name only if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
        }),
      Function: z.string().meta({ description: 'The conditions of the rule.' }),
      Actions: z
        .array(RuleActionSchema)
        .meta({ description: 'A list of actions to be run when the rule is triggered.' }),
      PublishStatus: z
        .enum(['DRAFT', 'PUBLISHED'])
        .meta({ description: 'The publish status of the rule.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRulesInstanceIdRuleId = os
  .route({
    method: 'DELETE',
    path: '/rules/{InstanceId}/{RuleId}',
    description: 'Deletes a rule for the specified Amazon Connect instance.',
    successDescription: 'Success',
  })
  .input(z.object({ InstanceId: z.string().min(1).max(100), RuleId: z.string().min(1).max(256) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      publishStatus: v.optional(v.picklist(['DRAFT', 'PUBLISHED'])),
      eventSourceName: v.optional(
        v.picklist([
          'OnPostCallAnalysisAvailable',
          'OnRealTimeCallAnalysisAvailable',
          'OnPostChatAnalysisAvailable',
          'OnZendeskTicketCreate',
          'OnZendeskTicketStatusUpdate',
          'OnSalesforceCaseCreate',
        ]),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
      ),
      nextToken: v.optional(v.string()),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9a-zA-Z._-]+/), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('A unique name for the rule.'),
      ),
      TriggerEventSource: v.pipe(
        v.partial(
          v.object({
            EventSourceName: v.intersect([
              EventSourceNameSchema,
              v.pipe(v.any(), v.description('The name of the event source.')),
            ]),
            IntegrationAssociationId: v.intersect([
              IntegrationAssociationIdSchema,
              v.pipe(v.any(), v.description('The identifier for the integration association.')),
            ]),
          }),
        ),
        v.description(
          'The name of the event source. This field is required if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
        ),
      ),
      Function: v.pipe(v.string(), v.description('The conditions of the rule.')),
      Actions: v.pipe(
        v.array(RuleActionSchema),
        v.description('A list of actions to be run when the rule is triggered.'),
      ),
      PublishStatus: v.pipe(
        v.picklist(['DRAFT', 'PUBLISHED']),
        v.description('The publish status of the rule.'),
      ),
      ClientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(500)),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      ),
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
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      RuleId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
    }),
  )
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
    v.object({
      RuleId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9a-zA-Z._-]+/), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description(
          'The name of the rule. You can change the name only if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
        ),
      ),
      Function: v.pipe(v.string(), v.description('The conditions of the rule.')),
      Actions: v.pipe(
        v.array(RuleActionSchema),
        v.description('A list of actions to be run when the rule is triggered.'),
      ),
      PublishStatus: v.pipe(
        v.picklist(['DRAFT', 'PUBLISHED']),
        v.description('The publish status of the rule.'),
      ),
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
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      RuleId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

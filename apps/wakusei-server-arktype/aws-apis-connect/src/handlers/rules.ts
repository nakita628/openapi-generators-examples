import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'publishStatus?': type("'DRAFT' | 'PUBLISHED'"),
      'eventSourceName?': type(
        "'OnPostCallAnalysisAvailable' | 'OnRealTimeCallAnalysisAvailable' | 'OnPostChatAnalysisAvailable' | 'OnZendeskTicketCreate' | 'OnZendeskTicketStatusUpdate' | 'OnSalesforceCaseCreate'",
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'nextToken?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      Name: type('string')
        .and(/^[0-9a-zA-Z._-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('A unique name for the rule.'),
      TriggerEventSource: type({
        'EventSourceName?': type(EventSourceNameSchema).and(
          type('unknown').describe('The name of the event source.'),
        ),
        'IntegrationAssociationId?': type(IntegrationAssociationIdSchema).and(
          type('unknown').describe('The identifier for the integration association.'),
        ),
      }).describe(
        'The name of the event source. This field is required if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
      ),
      Function: type('string').describe('The conditions of the rule.'),
      Actions: type(RuleActionSchema)
        .array()
        .describe('A list of actions to be run when the rule is triggered.'),
      PublishStatus: type("'DRAFT' | 'PUBLISHED'").describe('The publish status of the rule.'),
      'ClientToken?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      RuleId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
    type({
      RuleId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      Name: type('string')
        .and(/^[0-9a-zA-Z._-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'The name of the rule. You can change the name only if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
        ),
      Function: type('string').describe('The conditions of the rule.'),
      Actions: type(RuleActionSchema)
        .array()
        .describe('A list of actions to be run when the rule is triggered.'),
      PublishStatus: type("'DRAFT' | 'PUBLISHED'").describe('The publish status of the rule.'),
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      RuleId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateRuleResponseSchema,
  DescribeRuleResponseSchema,
  EventSourceNameSchema,
  IntegrationAssociationIdSchema,
  ListRulesResponseSchema,
  RuleActionSchema,
} from '../components'

const t = initTRPC.create()

export const rulesRouter = t.router({
  getRulesInstanceId: t.procedure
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
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200))),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesInstanceId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesInstanceIdRuleId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        RuleId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    )
    .output(DescribeRuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRulesInstanceIdRuleId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesInstanceIdRuleId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        RuleId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

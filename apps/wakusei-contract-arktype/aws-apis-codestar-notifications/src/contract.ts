import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  CreateNotificationRuleResultSchema,
  DeleteNotificationRuleResultSchema,
  DeleteTargetResultSchema,
  DescribeNotificationRuleResultSchema,
  EventTypeIdSchema,
  ListEventTypesFilterSchema,
  ListEventTypesResultSchema,
  ListNotificationRulesFilterSchema,
  ListNotificationRulesResultSchema,
  ListTagsForResourceResultSchema,
  ListTargetsFilterSchema,
  ListTargetsResultSchema,
  SubscribeResultSchema,
  TagKeySchema,
  TagResourceResultSchema,
  TagValueSchema,
  TargetAddressSchema,
  TargetSchema,
  TargetTypeSchema,
  UnsubscribeResultSchema,
  UntagResourceResultSchema,
  UpdateNotificationRuleResultSchema,
} from './components'

export const contract = {
  postCreateNotificationRule: oc
    .route({
      method: 'POST',
      path: '/createNotificationRule',
      description:
        'Creates a notification rule for a resource. The rule specifies the events you want notifications about and the targets (such as Chatbot topics or Chatbot clients configured for Slack) where you want to receive them.',
      successDescription: 'Success',
    })
    .input(
      type({
        Name: type('string')
          .and(/[A-Za-z0-9\-_ ]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The name for the notification rule. Notification rule names must be unique in your Amazon Web Services account.',
          ),
        EventTypeIds: type(EventTypeIdSchema)
          .array()
          .describe(
            'A list of event types associated with this notification rule. For a list of allowed events, see <a>EventTypeSummary</a>.',
          ),
        Resource: type('string')
          .and(/^arn:aws[^:\s]*:[^:\s]*:[^:\s]*:[0-9]{12}:[^\s]+$/)
          .describe(
            'The Amazon Resource Name (ARN) of the resource to associate with the notification rule. Supported resources include pipelines in CodePipeline, repositories in CodeCommit, and build projects in CodeBuild.',
          ),
        Targets: type(type(TargetSchema).array())
          .and(type('unknown[] <= 10'))
          .describe(
            'A list of Amazon Resource Names (ARNs) of Amazon Simple Notification Service topics and Chatbot clients to associate with the notification rule.',
          ),
        DetailType: type("'BASIC' | 'FULL'").describe(
          'The level of detail to include in the notifications for this resource. <code>BASIC</code> will include only the contents of the event as it would appear in Amazon CloudWatch. <code>FULL</code> will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
        ),
        'ClientRequestToken?': type('string')
          .and(/^[\w:\/-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request with the same parameters is received and a token is included, the request returns information about the initial request that used that token.</p> <note> <p>The Amazon Web Services SDKs prepopulate client request tokens. If you are using an Amazon Web Services SDK, an idempotency token is created for you.</p> </note>',
          ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'A list of tags to apply to this notification rule. Key names cannot start with "<code>aws</code>". ',
        ),
        'Status?': type("'ENABLED' | 'DISABLED'").describe(
          "The status of the notification rule. The default value is <code>ENABLED</code>. If the status is set to <code>DISABLED</code>, notifications aren't sent for the notification rule.",
        ),
      }),
    )
    .output(CreateNotificationRuleResultSchema),
  postDeleteNotificationRule: oc
    .route({
      method: 'POST',
      path: '/deleteNotificationRule',
      description: 'Deletes a notification rule for a resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        Arn: type('string')
          .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
          .describe('The Amazon Resource Name (ARN) of the notification rule you want to delete.'),
      }),
    )
    .output(DeleteNotificationRuleResultSchema),
  postDeleteTarget: oc
    .route({
      method: 'POST',
      path: '/deleteTarget',
      description: 'Deletes a specified target for notifications.',
      successDescription: 'Success',
    })
    .input(
      type({
        TargetAddress: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client to delete.',
          ),
        'ForceUnsubscribeAll?': type('boolean').describe(
          'A Boolean value that can be used to delete all associations with this Chatbot topic. The default value is FALSE. If set to TRUE, all associations between that target and every notification rule in your Amazon Web Services account are deleted.',
        ),
      }),
    )
    .output(DeleteTargetResultSchema),
  postDescribeNotificationRule: oc
    .route({
      method: 'POST',
      path: '/describeNotificationRule',
      description: 'Returns information about a specified notification rule.',
      successDescription: 'Success',
    })
    .input(
      type({
        Arn: type('string')
          .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
          .describe('The Amazon Resource Name (ARN) of the notification rule.'),
      }),
    )
    .output(DescribeNotificationRuleResultSchema),
  postListEventTypes: oc
    .route({
      method: 'POST',
      path: '/listEventTypes',
      description:
        'Returns information about the event types available for configuring notifications.',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        'Filters?': type(ListEventTypesFilterSchema)
          .array()
          .describe('The filters to use to return information by service or resource type.'),
      }),
    )
    .output(ListEventTypesResultSchema),
  postListNotificationRules: oc
    .route({
      method: 'POST',
      path: '/listNotificationRules',
      description: 'Returns a list of the notification rules for an Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        'Filters?': type(ListNotificationRulesFilterSchema)
          .array()
          .describe(
            '<p>The filters to use to return information by service or resource type. For valid values, see <a>ListNotificationRulesFilter</a>.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
          ),
      }),
    )
    .output(ListNotificationRulesResultSchema),
  postListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/listTagsForResource',
      description: 'Returns a list of the tags associated with a notification rule.',
      successDescription: 'Success',
    })
    .input(
      type({
        Arn: type('string')
          .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
          .describe('The Amazon Resource Name (ARN) for the notification rule.'),
      }),
    )
    .output(ListTagsForResourceResultSchema),
  postListTargets: oc
    .route({
      method: 'POST',
      path: '/listTargets',
      description:
        'Returns a list of the notification rule targets for an Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        'Filters?': type(ListTargetsFilterSchema)
          .array()
          .describe(
            '<p>The filters to use to return information by service or resource type. Valid filters include target type, target address, and target status.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
          ),
      }),
    )
    .output(ListTargetsResultSchema),
  postSubscribe: oc
    .route({
      method: 'POST',
      path: '/subscribe',
      description:
        'Creates an association between a notification rule and an Chatbot topic or Chatbot client so that the associated target can receive notifications when the events described in the rule are triggered.',
      successDescription: 'Success',
    })
    .input(
      type({
        Arn: type('string')
          .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
          .describe(
            'The Amazon Resource Name (ARN) of the notification rule for which you want to create the association.',
          ),
        Target: type({
          'TargetType?': type(TargetTypeSchema).and(
            type('unknown').describe(
              '<p>The target type. Can be an Chatbot topic or Chatbot client.</p> <ul> <li> <p>Chatbot topics are specified as <code>SNS</code>.</p> </li> <li> <p>Chatbot clients are specified as <code>AWSChatbotSlack</code>.</p> </li> </ul>',
            ),
          ),
          'TargetAddress?': type(TargetAddressSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client.',
            ),
          ),
        }).describe(
          'Information about the Chatbot topics or Chatbot clients associated with a notification rule.',
        ),
        'ClientRequestToken?': type('string')
          .and(/^[\w:\/-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
          ),
      }),
    )
    .output(SubscribeResultSchema),
  postTagResource: oc
    .route({
      method: 'POST',
      path: '/tagResource',
      description: 'Associates a set of provided tags with a notification rule.',
      successDescription: 'Success',
    })
    .input(
      type({
        Arn: type('string')
          .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
          .describe('The Amazon Resource Name (ARN) of the notification rule to tag.'),
        Tags: type({ '[string]': TagValueSchema }).describe(
          'The list of tags to associate with the resource. Tag key names cannot start with "<code>aws</code>".',
        ),
      }),
    )
    .output(TagResourceResultSchema),
  postUnsubscribe: oc
    .route({
      method: 'POST',
      path: '/unsubscribe',
      description:
        'Removes an association between a notification rule and an Chatbot topic so that subscribers to that topic stop receiving notifications when the events described in the rule are triggered.',
      successDescription: 'Success',
    })
    .input(
      type({
        Arn: type('string')
          .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
          .describe('The Amazon Resource Name (ARN) of the notification rule.'),
        TargetAddress: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))
          .describe('The ARN of the Chatbot topic to unsubscribe from the notification rule.'),
      }),
    )
    .output(UnsubscribeResultSchema),
  postUntagResourceResourceArnTagKeys: oc
    .route({
      method: 'POST',
      path: '/untagResource/{resourceArn}#tagKeys',
      description:
        'Removes the association between one or more provided tags and a notification rule.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string').and(
          /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
        ),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TagKeySchema).array(),
        ),
      }),
    )
    .output(UntagResourceResultSchema),
  postUpdateNotificationRule: oc
    .route({
      method: 'POST',
      path: '/updateNotificationRule',
      description:
        '<p>Updates a notification rule for a resource. You can change the events that trigger the notification rule, the status of the rule, and the targets that receive the notifications.</p> <note> <p>To add or remove tags for a notification rule, you must use <a>TagResource</a> and <a>UntagResource</a>.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        Arn: type('string')
          .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
          .describe('The Amazon Resource Name (ARN) of the notification rule.'),
        'Name?': type('string')
          .and(/[A-Za-z0-9\-_ ]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the notification rule.'),
        'Status?': type("'ENABLED' | 'DISABLED'").describe(
          'The status of the notification rule. Valid statuses include enabled (sending notifications) or disabled (not sending notifications).',
        ),
        'EventTypeIds?': type(EventTypeIdSchema)
          .array()
          .describe(
            'A list of event types associated with this notification rule. For a complete list of event types and IDs, see <a href="https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api">Notification concepts</a> in the <i>Developer Tools Console User Guide</i>.',
          ),
        'Targets?': type(type(TargetSchema).array())
          .and(type('unknown[] <= 10'))
          .describe(
            'The address and type of the targets to receive notifications from this notification rule.',
          ),
        'DetailType?': type("'BASIC' | 'FULL'").describe(
          'The level of detail to include in the notifications for this resource. BASIC will include only the contents of the event as it would appear in Amazon CloudWatch. FULL will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
        ),
      }),
    )
    .output(UpdateNotificationRuleResultSchema),
}

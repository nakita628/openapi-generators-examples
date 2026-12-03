import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AddNotificationChannelResponseSchema,
  AmazonCodeGuruProfilerIntegrationSchema,
  AwsAccountIdSchema,
  CloudFormationCostEstimationResourceCollectionFilterSchema,
  DeleteInsightResponseSchema,
  DescribeAccountHealthResponseSchema,
  DescribeAccountOverviewResponseSchema,
  DescribeAnomalyResponseSchema,
  DescribeEventSourcesConfigResponseSchema,
  DescribeFeedbackResponseSchema,
  DescribeInsightResponseSchema,
  DescribeOrganizationHealthResponseSchema,
  DescribeOrganizationOverviewResponseSchema,
  DescribeOrganizationResourceCollectionHealthResponseSchema,
  DescribeResourceCollectionHealthResponseSchema,
  DescribeServiceIntegrationResponseSchema,
  EventClassSchema,
  EventDataSourceSchema,
  EventSourceSchema,
  EventTimeRangeSchema,
  GetCostEstimationResponseSchema,
  GetResourceCollectionResponseSchema,
  InsightFeedbackOptionSchema,
  InsightIdSchema,
  InsightSeveritiesSchema,
  InsightStatusesSchema,
  ListAnomaliesForInsightResponseSchema,
  ListAnomalousLogGroupsResponseSchema,
  ListEventsResponseSchema,
  ListInsightsAnyStatusFilterSchema,
  ListInsightsClosedStatusFilterSchema,
  ListInsightsOngoingStatusFilterSchema,
  ListInsightsResponseSchema,
  ListMonitoredResourcesResponseSchema,
  ListNotificationChannelsResponseSchema,
  ListOrganizationInsightsResponseSchema,
  ListRecommendationsResponseSchema,
  LogsAnomalyDetectionIntegrationConfigSchema,
  NotificationFilterConfigSchema,
  OpsCenterIntegrationConfigSchema,
  OrganizationalUnitIdSchema,
  PutFeedbackResponseSchema,
  RemoveNotificationChannelResponseSchema,
  ResourceCollectionSchema,
  ResourcePermissionSchema,
  ResourceTypeFiltersSchema,
  SearchInsightsResponseSchema,
  SearchOrganizationInsightsResponseSchema,
  ServiceCollectionSchema,
  SnsChannelConfigSchema,
  StartCostEstimationResponseSchema,
  TagCostEstimationResourceCollectionFiltersSchema,
  TimestampSchema,
  UpdateCloudFormationCollectionFilterSchema,
  UpdateEventSourcesConfigResponseSchema,
  UpdateResourceCollectionResponseSchema,
  UpdateServiceIntegrationResponseSchema,
  UpdateTagCollectionFiltersSchema,
} from './components'

export const contract = {
  postChannels: oc
    .route({
      method: 'POST',
      path: '/channels',
      description:
        ' Returns a list of notification channels configured for DevOps Guru. Each notification channel is used to notify you when DevOps Guru generates an insight that contains information about how to improve your operations. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS). ',
      successDescription: 'Success',
    })
    .input(v.object({ NextToken: v.optional(v.string()) }))
    .output(ListNotificationChannelsResponseSchema),
  putChannels: oc
    .route({
      method: 'PUT',
      path: '/channels',
      description:
        '<p> Adds a notification channel to DevOps Guru. A notification channel is used to notify you about important DevOps Guru events, such as when an insight is generated. </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Config: v.pipe(
          v.partial(
            v.object({
              Sns: v.intersect([
                SnsChannelConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p> Information about a notification channel configured in DevOps Guru to send notifications when insights are created. </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
                  ),
                ),
              ]),
              Filters: v.intersect([
                NotificationFilterConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' The filter configurations for the Amazon SNS notification topic you use with DevOps Guru. If you do not provide filter configurations, the default configurations are to receive notifications for all message types of <code>High</code> or <code>Medium</code> severity. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' Information about notification channels you have configured with DevOps Guru. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS).',
          ),
        ),
      }),
    )
    .output(AddNotificationChannelResponseSchema),
  getInsightsId: oc
    .route({
      method: 'GET',
      path: '/insights/{Id}',
      description: ' Returns details about an insight that you specify using its ID. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Id: v.pipe(v.string(), v.regex(/^[\w-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
        AccountId: v.optional(v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12))),
      }),
    )
    .output(DescribeInsightResponseSchema),
  deleteInsightsId: oc
    .route({
      method: 'DELETE',
      path: '/insights/{Id}',
      description:
        'Deletes the insight along with the associated anomalies, events and recommendations.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Id: v.pipe(v.string(), v.regex(/^[\w-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    )
    .output(DeleteInsightResponseSchema),
  getAccountsHealth: oc
    .route({
      method: 'GET',
      path: '/accounts/health',
      description:
        ' Returns the number of open reactive insights, the number of open proactive insights, and the number of metrics analyzed in your Amazon Web Services account. Use these numbers to gauge the health of operations in your Amazon Web Services account. ',
      successDescription: 'Success',
    })
    .output(DescribeAccountHealthResponseSchema),
  postAccountsOverview: oc
    .route({
      method: 'POST',
      path: '/accounts/overview',
      description:
        ' For the time range passed in, returns the number of open reactive insight that were created, the number of open proactive insights that were created, and the Mean Time to Recover (MTTR) for all closed reactive insights. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        FromTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            ' The start of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred after this day. ',
          ),
        ),
        ToTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              ' The end of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred before this day. If this is not specified, then the current day is used. ',
            ),
          ),
        ),
      }),
    )
    .output(DescribeAccountOverviewResponseSchema),
  getAnomaliesId: oc
    .route({
      method: 'GET',
      path: '/anomalies/{Id}',
      description: ' Returns details about an anomaly that you specify using its ID. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Id: v.pipe(v.string(), v.regex(/^[\w~.-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
        AccountId: v.optional(v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12))),
      }),
    )
    .output(DescribeAnomalyResponseSchema),
  postEventSources: oc
    .route({
      method: 'POST',
      path: '/event-sources',
      description:
        'Returns the integration status of services that are integrated with DevOps Guru as Consumer via EventBridge. The one service that can be integrated with DevOps Guru is Amazon CodeGuru Profiler, which can produce proactive recommendations which can be stored and viewed in DevOps Guru.',
      successDescription: 'Success',
    })
    .output(DescribeEventSourcesConfigResponseSchema),
  putEventSources: oc
    .route({
      method: 'PUT',
      path: '/event-sources',
      description:
        'Enables or disables integration with a service that can be integrated with DevOps Guru. The one service that can be integrated with DevOps Guru is Amazon CodeGuru Profiler, which can produce proactive recommendations which can be stored and viewed in DevOps Guru.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          EventSources: v.pipe(
            v.partial(
              v.object({
                AmazonCodeGuruProfiler: v.intersect([
                  AmazonCodeGuruProfilerIntegrationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Information about whether DevOps Guru is configured to consume recommendations which are generated from AWS CodeGuru Profiler.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Information about the integration of DevOps Guru as consumer with another AWS service, such as AWS CodeGuru Profiler via EventBridge.',
            ),
          ),
        }),
      ),
    )
    .output(UpdateEventSourcesConfigResponseSchema),
  postFeedback: oc
    .route({
      method: 'POST',
      path: '/feedback',
      description:
        ' Returns the most recent feedback submitted in the current Amazon Web Services account and Region. ',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          InsightId: v.pipe(
            v.pipe(v.string(), v.regex(/^[\w-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description(' The ID of the insight for which the feedback was provided. '),
          ),
        }),
      ),
    )
    .output(DescribeFeedbackResponseSchema),
  putFeedback: oc
    .route({
      method: 'PUT',
      path: '/feedback',
      description: ' Collects customer feedback about the specified insight. ',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          InsightFeedback: v.pipe(
            v.partial(
              v.object({
                Id: v.intersect([
                  InsightIdSchema,
                  v.pipe(v.any(), v.description(' The insight feedback ID. ')),
                ]),
                Feedback: v.intersect([
                  InsightFeedbackOptionSchema,
                  v.pipe(v.any(), v.description(' The feedback provided by the customer. ')),
                ]),
              }),
            ),
            v.description(' Information about insight feedback received from a customer. '),
          ),
        }),
      ),
    )
    .output(PutFeedbackResponseSchema),
  postOrganizationHealth: oc
    .route({
      method: 'POST',
      path: '/organization/health',
      description:
        'Returns active insights, predictive insights, and resource hours analyzed in last hour.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          AccountIds: v.pipe(
            v.pipe(v.array(AwsAccountIdSchema), v.minLength(0), v.maxLength(5)),
            v.description('The ID of the Amazon Web Services account.'),
          ),
          OrganizationalUnitIds: v.pipe(
            v.pipe(v.array(OrganizationalUnitIdSchema), v.minLength(0), v.maxLength(5)),
            v.description('The ID of the organizational unit.'),
          ),
        }),
      ),
    )
    .output(DescribeOrganizationHealthResponseSchema),
  postOrganizationOverview: oc
    .route({
      method: 'POST',
      path: '/organization/overview',
      description:
        "Returns an overview of your organization's history based on the specified time range. The overview includes the total reactive and proactive insights.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        FromTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            ' The start of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred after this day. ',
          ),
        ),
        ToTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              ' The end of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred before this day. If this is not specified, then the current day is used. ',
            ),
          ),
        ),
        AccountIds: v.optional(
          v.pipe(
            v.pipe(v.array(AwsAccountIdSchema), v.minLength(0), v.maxLength(5)),
            v.description('The ID of the Amazon Web Services account.'),
          ),
        ),
        OrganizationalUnitIds: v.optional(
          v.pipe(
            v.pipe(v.array(OrganizationalUnitIdSchema), v.minLength(0), v.maxLength(5)),
            v.description('The ID of the organizational unit.'),
          ),
        ),
      }),
    )
    .output(DescribeOrganizationOverviewResponseSchema),
  postOrganizationHealthResourceCollection: oc
    .route({
      method: 'POST',
      path: '/organization/health/resource-collection',
      description:
        "Provides an overview of your system's health. If additional member accounts are part of your organization, you can filter those accounts using the <code>AccountIds</code> field.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        OrganizationResourceCollectionType: v.pipe(
          v.picklist(['AWS_CLOUD_FORMATION', 'AWS_SERVICE', 'AWS_ACCOUNT', 'AWS_TAGS']),
          v.description(
            ' An Amazon Web Services resource collection type. This type specifies how analyzed Amazon Web Services resources are defined. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
          ),
        ),
        AccountIds: v.optional(
          v.pipe(
            v.pipe(v.array(AwsAccountIdSchema), v.minLength(0), v.maxLength(5)),
            v.description('The ID of the Amazon Web Services account.'),
          ),
        ),
        OrganizationalUnitIds: v.optional(
          v.pipe(
            v.pipe(v.array(OrganizationalUnitIdSchema), v.minLength(0), v.maxLength(5)),
            v.description('The ID of the organizational unit.'),
          ),
        ),
        MaxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
            v.description(
              'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
            ),
          ),
        ),
      }),
    )
    .output(DescribeOrganizationResourceCollectionHealthResponseSchema),
  getAccountsHealthResourceCollectionResourceCollectionType: oc
    .route({
      method: 'GET',
      path: '/accounts/health/resource-collection/{ResourceCollectionType}',
      description:
        ' Returns the number of open proactive insights, open reactive insights, and the Mean Time to Recover (MTTR) for all closed insights in resource collections in your account. You specify the type of Amazon Web Services resources collection. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceCollectionType: v.picklist(['AWS_CLOUD_FORMATION', 'AWS_SERVICE', 'AWS_TAGS']),
        NextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.codePoints(36),
          ),
        ),
      }),
    )
    .output(DescribeResourceCollectionHealthResponseSchema),
  getServiceIntegrations: oc
    .route({
      method: 'GET',
      path: '/service-integrations',
      description:
        ' Returns the integration status of services that are integrated with DevOps Guru. The one service that can be integrated with DevOps Guru is Amazon Web Services Systems Manager, which can be used to create an OpsItem for each generated insight. ',
      successDescription: 'Success',
    })
    .output(DescribeServiceIntegrationResponseSchema),
  putServiceIntegrations: oc
    .route({
      method: 'PUT',
      path: '/service-integrations',
      description:
        ' Enables or disables integration with a service that can be integrated with DevOps Guru. The one service that can be integrated with DevOps Guru is Amazon Web Services Systems Manager, which can be used to create an OpsItem for each generated insight. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ServiceIntegration: v.pipe(
          v.partial(
            v.object({
              OpsCenter: OpsCenterIntegrationConfigSchema,
              LogsAnomalyDetection: v.intersect([
                LogsAnomalyDetectionIntegrationConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' Information about whether DevOps Guru is configured to perform log anomaly detection on Amazon CloudWatch log groups. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' Information about updating the integration status of an Amazon Web Services service, such as Amazon Web Services Systems Manager, with DevOps Guru. ',
          ),
        ),
      }),
    )
    .output(UpdateServiceIntegrationResponseSchema),
  getCostEstimation: oc
    .route({
      method: 'GET',
      path: '/cost-estimation',
      description:
        'Returns an estimate of the monthly cost for DevOps Guru to analyze your Amazon Web Services resources. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/cost-estimate.html">Estimate your Amazon DevOps Guru costs</a> and <a href="http://aws.amazon.com/devops-guru/pricing/">Amazon DevOps Guru pricing</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.codePoints(36),
          ),
        ),
      }),
    )
    .output(GetCostEstimationResponseSchema),
  putCostEstimation: oc
    .route({
      method: 'PUT',
      path: '/cost-estimation',
      description:
        'Starts the creation of an estimate of the monthly cost to analyze your Amazon Web Services resources.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceCollection: v.pipe(
          v.partial(
            v.object({
              CloudFormation: v.intersect([
                CloudFormationCostEstimationResourceCollectionFilterSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that specifies the CloudFormation stack that defines the Amazon Web Services resources used to create a monthly estimate for DevOps Guru.',
                  ),
                ),
              ]),
              Tags: v.intersect([
                TagCostEstimationResourceCollectionFiltersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The Amazon Web Services tags used to filter the resource collection that is used for a cost estimate.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Information about a filter used to specify which Amazon Web Services resources are analyzed to create a monthly DevOps Guru cost estimate. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/cost-estimate.html">Estimate your Amazon DevOps Guru costs</a> and <a href="http://aws.amazon.com/devops-guru/pricing/">Amazon DevOps Guru pricing</a>. ',
          ),
        ),
        ClientToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*$/),
              v.minCodePoints(1),
              v.maxCodePoints(100),
            ),
            v.description('The idempotency token used to identify each cost estimate request.'),
          ),
        ),
      }),
    )
    .output(StartCostEstimationResponseSchema),
  getResourceCollectionsResourceCollectionType: oc
    .route({
      method: 'GET',
      path: '/resource-collections/{ResourceCollectionType}',
      description:
        ' Returns lists Amazon Web Services resources that are of the specified resource collection type. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceCollectionType: v.picklist(['AWS_CLOUD_FORMATION', 'AWS_SERVICE', 'AWS_TAGS']),
        NextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.codePoints(36),
          ),
        ),
      }),
    )
    .output(GetResourceCollectionResponseSchema),
  postAnomaliesInsightInsightId: oc
    .route({
      method: 'POST',
      path: '/anomalies/insight/{InsightId}',
      description:
        ' Returns a list of the anomalies that belong to an insight that you specify using its ID. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        InsightId: v.pipe(
          v.string(),
          v.regex(/^[\w-]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        StartTimeRange: v.optional(
          v.pipe(
            v.partial(
              v.object({
                FromTime: v.intersect([
                  TimestampSchema,
                  v.pipe(v.any(), v.description(' The start time of the time range. ')),
                ]),
                ToTime: v.intersect([
                  TimestampSchema,
                  v.pipe(v.any(), v.description(' The end time of the time range. ')),
                ]),
              }),
            ),
            v.description(
              ' A time range used to specify when the behavior of an insight or anomaly started. ',
            ),
          ),
        ),
        AccountId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12)),
            v.description('The ID of the Amazon Web Services account. '),
          ),
        ),
        Filters: v.optional(
          v.pipe(
            v.partial(v.object({ ServiceCollection: ServiceCollectionSchema })),
            v.description(' Specifies one or more service names that are used to list anomalies. '),
          ),
        ),
      }),
    )
    .output(ListAnomaliesForInsightResponseSchema),
  postListLogAnomalies: oc
    .route({
      method: 'POST',
      path: '/list-log-anomalies',
      description: ' Returns the list of log groups that contain log anomalies. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        InsightId: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(' The ID of the insight containing the log groups. '),
        ),
      }),
    )
    .output(ListAnomalousLogGroupsResponseSchema),
  postEvents: oc
    .route({
      method: 'POST',
      path: '/events',
      description:
        ' Returns a list of the events emitted by the resources that are evaluated by DevOps Guru. You can use filters to specify which events are returned. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Filters: v.pipe(
          v.partial(
            v.object({
              InsightId: v.intersect([
                InsightIdSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' An ID of an insight that is related to the events you want to filter for. ',
                  ),
                ),
              ]),
              EventTimeRange: v.intersect([
                EventTimeRangeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' A time range during which you want the filtered events to have occurred. ',
                  ),
                ),
              ]),
              EventClass: v.intersect([
                EventClassSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' The class of the events you want to filter for, such as an infrastructure change, a deployment, or a schema change. ',
                  ),
                ),
              ]),
              EventSource: v.intersect([
                EventSourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' The Amazon Web Services source that emitted the events you want to filter for. ',
                  ),
                ),
              ]),
              DataSource: v.intersect([
                EventDataSourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' The source, <code>AWS_CLOUD_TRAIL</code> or <code>AWS_CODE_DEPLOY</code>, of the events you want returned. ',
                  ),
                ),
              ]),
              ResourceCollection: ResourceCollectionSchema,
            }),
          ),
          v.description(
            ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
          ),
        ),
        AccountId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12)),
            v.description('The ID of the Amazon Web Services account. '),
          ),
        ),
      }),
    )
    .output(ListEventsResponseSchema),
  postInsights: oc
    .route({
      method: 'POST',
      path: '/insights',
      description:
        ' Returns a list of insights in your Amazon Web Services account. You can specify which insights are returned by their start time and status (<code>ONGOING</code>, <code>CLOSED</code>, or <code>ANY</code>). ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        StatusFilter: v.pipe(
          v.partial(
            v.object({
              Ongoing: v.intersect([
                ListInsightsOngoingStatusFilterSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' A <code>ListInsightsAnyStatusFilter</code> that specifies ongoing insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                  ),
                ),
              ]),
              Closed: v.intersect([
                ListInsightsClosedStatusFilterSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' A <code>ListInsightsClosedStatusFilter</code> that specifies closed insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                  ),
                ),
              ]),
              Any: v.intersect([
                ListInsightsAnyStatusFilterSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' A <code>ListInsightsAnyStatusFilter</code> that specifies insights of any status that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
          ),
        ),
      }),
    )
    .output(ListInsightsResponseSchema),
  postMonitoredResources: oc
    .route({
      method: 'POST',
      path: '/monitoredResources',
      description:
        ' Returns the list of all log groups that are being monitored and tagged by DevOps Guru. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ResourcePermission: v.intersect([
                  ResourcePermissionSchema,
                  v.pipe(v.any(), v.description(' The permission status of a resource. ')),
                ]),
                ResourceTypeFilters: v.intersect([
                  ResourceTypeFiltersSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' The type of resource that you wish to retrieve, such as log groups. ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
            ),
          ),
        ),
      }),
    )
    .output(ListMonitoredResourcesResponseSchema),
  postOrganizationInsights: oc
    .route({
      method: 'POST',
      path: '/organization/insights',
      description: 'Returns a list of insights associated with the account or OU Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        StatusFilter: v.pipe(
          v.partial(
            v.object({
              Ongoing: v.intersect([
                ListInsightsOngoingStatusFilterSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' A <code>ListInsightsAnyStatusFilter</code> that specifies ongoing insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                  ),
                ),
              ]),
              Closed: v.intersect([
                ListInsightsClosedStatusFilterSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' A <code>ListInsightsClosedStatusFilter</code> that specifies closed insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                  ),
                ),
              ]),
              Any: v.intersect([
                ListInsightsAnyStatusFilterSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' A <code>ListInsightsAnyStatusFilter</code> that specifies insights of any status that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
          ),
        ),
        AccountIds: v.optional(
          v.pipe(
            v.pipe(v.array(AwsAccountIdSchema), v.minLength(0), v.maxLength(1)),
            v.description('The ID of the Amazon Web Services account. '),
          ),
        ),
        OrganizationalUnitIds: v.optional(
          v.pipe(
            v.pipe(v.array(OrganizationalUnitIdSchema), v.minLength(0), v.maxLength(1)),
            v.description('The ID of the organizational unit.'),
          ),
        ),
      }),
    )
    .output(ListOrganizationInsightsResponseSchema),
  postRecommendations: oc
    .route({
      method: 'POST',
      path: '/recommendations',
      description:
        " Returns a list of a specified insight's recommendations. Each recommendation includes a list of related metrics and a list of related events. ",
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        InsightId: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(' The ID of the requested insight. '),
        ),
        Locale: v.optional(
          v.pipe(
            v.picklist([
              'DE_DE',
              'EN_US',
              'EN_GB',
              'ES_ES',
              'FR_FR',
              'IT_IT',
              'JA_JP',
              'KO_KR',
              'PT_BR',
              'ZH_CN',
              'ZH_TW',
            ]),
            v.description('A locale that specifies the language to use for recommendations.'),
          ),
        ),
        AccountId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12)),
            v.description('The ID of the Amazon Web Services account. '),
          ),
        ),
      }),
    )
    .output(ListRecommendationsResponseSchema),
  deleteChannelsId: oc
    .route({
      method: 'DELETE',
      path: '/channels/{Id}',
      description:
        ' Removes a notification channel from DevOps Guru. A notification channel is used to notify you when DevOps Guru generates an insight that contains information about how to improve your operations. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Id: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    )
    .output(RemoveNotificationChannelResponseSchema),
  postInsightsSearch: oc
    .route({
      method: 'POST',
      path: '/insights/search',
      description:
        '<p> Returns a list of insights in your Amazon Web Services account. You can specify which insights are returned by their start time, one or more statuses (<code>ONGOING</code> or <code>CLOSED</code>), one or more severities (<code>LOW</code>, <code>MEDIUM</code>, and <code>HIGH</code>), and type (<code>REACTIVE</code> or <code>PROACTIVE</code>). </p> <p> Use the <code>Filters</code> parameter to specify status and severity search parameters. Use the <code>Type</code> parameter to specify <code>REACTIVE</code> or <code>PROACTIVE</code> in your search. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        StartTimeRange: v.pipe(
          v.partial(
            v.object({
              FromTime: v.intersect([
                TimestampSchema,
                v.pipe(v.any(), v.description(' The start time of the time range. ')),
              ]),
              ToTime: v.intersect([
                TimestampSchema,
                v.pipe(v.any(), v.description(' The end time of the time range. ')),
              ]),
            }),
          ),
          v.description(
            ' A time range used to specify when the behavior of an insight or anomaly started. ',
          ),
        ),
        Filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Severities: v.intersect([
                  InsightSeveritiesSchema,
                  v.pipe(
                    v.any(),
                    v.description(' An array of severity values used to search for insights. '),
                  ),
                ]),
                Statuses: v.intersect([
                  InsightStatusesSchema,
                  v.pipe(
                    v.any(),
                    v.description(' An array of status values used to search for insights. '),
                  ),
                ]),
                ResourceCollection: ResourceCollectionSchema,
                ServiceCollection: v.intersect([
                  ServiceCollectionSchema,
                  v.pipe(
                    v.any(),
                    v.description('A collection of the names of Amazon Web Services services.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies values used to filter responses when searching for insights. You can use a <code>ResourceCollection</code>, <code>ServiceCollection</code>, array of severities, and an array of status values. Each filter type contains one or more values to search for. If you specify multiple filter types, the filter types are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.',
            ),
          ),
        ),
        Type: v.pipe(
          v.picklist(['REACTIVE', 'PROACTIVE']),
          v.description(
            ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
          ),
        ),
      }),
    )
    .output(SearchInsightsResponseSchema),
  postOrganizationInsightsSearch: oc
    .route({
      method: 'POST',
      path: '/organization/insights/search',
      description:
        '<p> Returns a list of insights in your organization. You can specify which insights are returned by their start time, one or more statuses (<code>ONGOING</code>, <code>CLOSED</code>, and <code>CLOSED</code>), one or more severities (<code>LOW</code>, <code>MEDIUM</code>, and <code>HIGH</code>), and type (<code>REACTIVE</code> or <code>PROACTIVE</code>). </p> <p> Use the <code>Filters</code> parameter to specify status and severity search parameters. Use the <code>Type</code> parameter to specify <code>REACTIVE</code> or <code>PROACTIVE</code> in your search. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AccountIds: v.pipe(
          v.pipe(v.array(AwsAccountIdSchema), v.length(1)),
          v.description('The ID of the Amazon Web Services account. '),
        ),
        StartTimeRange: v.pipe(
          v.partial(
            v.object({
              FromTime: v.intersect([
                TimestampSchema,
                v.pipe(v.any(), v.description(' The start time of the time range. ')),
              ]),
              ToTime: v.intersect([
                TimestampSchema,
                v.pipe(v.any(), v.description(' The end time of the time range. ')),
              ]),
            }),
          ),
          v.description(
            ' A time range used to specify when the behavior of an insight or anomaly started. ',
          ),
        ),
        Filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Severities: v.intersect([
                  InsightSeveritiesSchema,
                  v.pipe(
                    v.any(),
                    v.description(' An array of severity values used to search for insights. '),
                  ),
                ]),
                Statuses: v.intersect([
                  InsightStatusesSchema,
                  v.pipe(
                    v.any(),
                    v.description(' An array of status values used to search for insights. '),
                  ),
                ]),
                ResourceCollection: ResourceCollectionSchema,
                ServiceCollection: ServiceCollectionSchema,
              }),
            ),
            v.description(
              ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
            ),
          ),
        ),
        Type: v.pipe(
          v.picklist(['REACTIVE', 'PROACTIVE']),
          v.description(
            ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
          ),
        ),
      }),
    )
    .output(SearchOrganizationInsightsResponseSchema),
  putResourceCollections: oc
    .route({
      method: 'PUT',
      path: '/resource-collections',
      description:
        ' Updates the collection of resources that DevOps Guru analyzes. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. This method also creates the IAM role required for you to use DevOps Guru. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.pipe(
          v.picklist(['ADD', 'REMOVE']),
          v.description(
            ' Specifies if the resource collection in the request is added or deleted to the resource collection. ',
          ),
        ),
        ResourceCollection: v.pipe(
          v.partial(
            v.object({
              CloudFormation: v.intersect([
                UpdateCloudFormationCollectionFilterSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' A collection of Amazon Web Services CloudFormation stacks. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
                  ),
                ),
              ]),
              Tags: v.intersect([
                UpdateTagCollectionFiltersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The updated Amazon Web Services tags used to filter the resources in the resource collection.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' Contains information used to update a collection of Amazon Web Services resources. ',
          ),
        ),
      }),
    )
    .output(UpdateResourceCollectionResponseSchema),
}

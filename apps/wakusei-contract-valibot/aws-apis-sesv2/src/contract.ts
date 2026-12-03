import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AdditionalContactEmailAddressSchema,
  BatchGetMetricDataQuerySchema,
  BatchGetMetricDataResponseSchema,
  BlacklistItemNameSchema,
  BulkEmailEntrySchema,
  CloudWatchDestinationSchema,
  ContactListDestinationSchema,
  ContactListNameSchema,
  CreateConfigurationSetEventDestinationResponseSchema,
  CreateConfigurationSetResponseSchema,
  CreateContactListResponseSchema,
  CreateContactResponseSchema,
  CreateCustomVerificationEmailTemplateResponseSchema,
  CreateDedicatedIpPoolResponseSchema,
  CreateDeliverabilityTestReportResponseSchema,
  CreateEmailIdentityPolicyResponseSchema,
  CreateEmailIdentityResponseSchema,
  CreateEmailTemplateResponseSchema,
  CreateImportJobResponseSchema,
  CustomRedirectDomainSchema,
  DashboardAttributesSchema,
  DashboardOptionsSchema,
  DataFormatSchema,
  DeleteConfigurationSetEventDestinationResponseSchema,
  DeleteConfigurationSetResponseSchema,
  DeleteContactListResponseSchema,
  DeleteContactResponseSchema,
  DeleteCustomVerificationEmailTemplateResponseSchema,
  DeleteDedicatedIpPoolResponseSchema,
  DeleteEmailIdentityPolicyResponseSchema,
  DeleteEmailIdentityResponseSchema,
  DeleteEmailTemplateResponseSchema,
  DeleteSuppressedDestinationResponseSchema,
  DkimSigningKeyLengthSchema,
  DomainDeliverabilityTrackingOptionSchema,
  EmailAddressListSchema,
  EmailAddressSchema,
  EmailTemplateHtmlSchema,
  EmailTemplateSubjectSchema,
  EmailTemplateTextSchema,
  EnabledSchema,
  EventTypesSchema,
  FeatureStatusSchema,
  GetAccountResponseSchema,
  GetBlacklistReportsResponseSchema,
  GetConfigurationSetEventDestinationsResponseSchema,
  GetConfigurationSetResponseSchema,
  GetContactListResponseSchema,
  GetContactResponseSchema,
  GetCustomVerificationEmailTemplateResponseSchema,
  GetDedicatedIpPoolResponseSchema,
  GetDedicatedIpResponseSchema,
  GetDedicatedIpsResponseSchema,
  GetDeliverabilityDashboardOptionsResponseSchema,
  GetDeliverabilityTestReportResponseSchema,
  GetDomainDeliverabilityCampaignResponseSchema,
  GetDomainStatisticsReportResponseSchema,
  GetEmailIdentityPoliciesResponseSchema,
  GetEmailIdentityResponseSchema,
  GetEmailTemplateResponseSchema,
  GetImportJobResponseSchema,
  GetSuppressedDestinationResponseSchema,
  GuardianAttributesSchema,
  GuardianOptionsSchema,
  KinesisFirehoseDestinationSchema,
  LastFreshStartSchema,
  ListConfigurationSetsResponseSchema,
  ListContactListsResponseSchema,
  ListContactsResponseSchema,
  ListCustomVerificationEmailTemplatesResponseSchema,
  ListDedicatedIpPoolsResponseSchema,
  ListDeliverabilityTestReportsResponseSchema,
  ListDomainDeliverabilityCampaignsResponseSchema,
  ListEmailIdentitiesResponseSchema,
  ListEmailTemplatesResponseSchema,
  ListImportJobsResponseSchema,
  ListRecommendationFilterValueSchema,
  ListRecommendationsResponseSchema,
  ListSuppressedDestinationsResponseSchema,
  ListTagsForResourceResponseSchema,
  MessageSchema,
  MessageTagSchema,
  PinpointDestinationSchema,
  PoolNameSchema,
  PrivateKeySchema,
  PutAccountDedicatedIpWarmupAttributesResponseSchema,
  PutAccountDetailsResponseSchema,
  PutAccountSendingAttributesResponseSchema,
  PutAccountSuppressionAttributesResponseSchema,
  PutAccountVdmAttributesResponseSchema,
  PutConfigurationSetDeliveryOptionsResponseSchema,
  PutConfigurationSetReputationOptionsResponseSchema,
  PutConfigurationSetSendingOptionsResponseSchema,
  PutConfigurationSetSuppressionOptionsResponseSchema,
  PutConfigurationSetTrackingOptionsResponseSchema,
  PutConfigurationSetVdmOptionsResponseSchema,
  PutDedicatedIpInPoolResponseSchema,
  PutDedicatedIpPoolScalingAttributesResponseSchema,
  PutDedicatedIpWarmupAttributesResponseSchema,
  PutDeliverabilityDashboardOptionResponseSchema,
  PutEmailIdentityConfigurationSetAttributesResponseSchema,
  PutEmailIdentityDkimAttributesResponseSchema,
  PutEmailIdentityDkimSigningAttributesResponseSchema,
  PutEmailIdentityFeedbackAttributesResponseSchema,
  PutEmailIdentityMailFromAttributesResponseSchema,
  PutSuppressedDestinationResponseSchema,
  RawMessageSchema,
  S3UrlSchema,
  SelectorSchema,
  SendBulkEmailResponseSchema,
  SendCustomVerificationEmailResponseSchema,
  SendEmailResponseSchema,
  SnsDestinationSchema,
  SubscriptionStatusSchema,
  SuppressionListDestinationSchema,
  SuppressionListReasonSchema,
  SuppressionListReasonsSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  TemplateSchema,
  TestRenderEmailTemplateResponseSchema,
  TlsPolicySchema,
  TopicFilterSchema,
  TopicNameSchema,
  TopicPreferenceSchema,
  TopicSchema,
  UntagResourceResponseSchema,
  UpdateConfigurationSetEventDestinationResponseSchema,
  UpdateContactListResponseSchema,
  UpdateContactResponseSchema,
  UpdateCustomVerificationEmailTemplateResponseSchema,
  UpdateEmailIdentityPolicyResponseSchema,
  UpdateEmailTemplateResponseSchema,
} from './components'

export const contract = {
  postV2EmailMetricsBatch: oc
    .route({
      method: 'POST',
      path: '/v2/email/metrics/batch',
      description:
        '<p>Retrieves batches of metric data collected based on your sending activity.</p> <p>You can execute this operation no more than 16 times per second, and with at most 160 queries from the batches per second (cumulative).</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Queries: v.pipe(
          v.pipe(v.array(BatchGetMetricDataQuerySchema), v.minLength(1), v.maxLength(10)),
          v.description('A list of queries for metrics to be retrieved.'),
        ),
      }),
    )
    .output(BatchGetMetricDataResponseSchema),
  getV2EmailConfigurationSets: oc
    .route({
      method: 'GET',
      path: '/v2/email/configuration-sets',
      description:
        '<p>List all of the configuration sets associated with your account in the current region.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        PageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ListConfigurationSetsResponseSchema),
  postV2EmailConfigurationSets: oc
    .route({
      method: 'POST',
      path: '/v2/email/configuration-sets',
      description:
        'Create a configuration set. <i>Configuration sets</i> are groups of rules that you can apply to the emails that you send. You apply a configuration set to an email by specifying the name of the configuration set when you call the Amazon SES API v2. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
        TrackingOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                CustomRedirectDomain: v.intersect([
                  CustomRedirectDomainSchema,
                  v.pipe(
                    v.any(),
                    v.description('The domain to use for tracking open and click events.'),
                  ),
                ]),
              }),
            ),
            v.description(
              "<p>An object that defines the tracking options for a configuration set. When you use the Amazon SES API v2 to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by Amazon Web Services. You can optionally configure the Amazon SES to use a domain that you operate for these images and links.</p>",
            ),
          ),
        ),
        DeliveryOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                TlsPolicy: v.intersect([
                  TlsPolicySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
                    ),
                  ),
                ]),
                SendingPoolName: v.intersect([
                  PoolNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the dedicated IP pool to associate with the configuration set.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Used to associate a configuration set with a dedicated IP pool.'),
          ),
        ),
        ReputationOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ReputationMetricsEnabled: v.intersect([
                  EnabledSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
                    ),
                  ),
                ]),
                LastFreshStart: v.intersect([
                  LastFreshStartSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current Amazon Web Services Region. ',
            ),
          ),
        ),
        SendingOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SendingEnabled: v.intersect([
                  EnabledSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Used to enable or disable email sending for messages that use this configuration set in the current Amazon Web Services Region.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description(
              'An array of objects that define the tags (keys and values) to associate with the configuration set.',
            ),
          ),
        ),
        SuppressionOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SuppressedReasons: v.intersect([
                  SuppressionListReasonsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'An object that contains information about the suppression list preferences for your account.',
            ),
          ),
        ),
        VdmOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DashboardOptions: v.intersect([
                  DashboardOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
                    ),
                  ),
                ]),
                GuardianOptions: v.intersect([
                  GuardianOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
            ),
          ),
        ),
      }),
    )
    .output(CreateConfigurationSetResponseSchema),
  getV2EmailConfigurationSetsConfigurationSetNameEventDestinations: oc
    .route({
      method: 'GET',
      path: '/v2/email/configuration-sets/{ConfigurationSetName}/event-destinations',
      description:
        '<p>Retrieve a list of event destinations that are associated with a configuration set.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
      }),
    )
    .output(GetConfigurationSetEventDestinationsResponseSchema),
  postV2EmailConfigurationSetsConfigurationSetNameEventDestinations: oc
    .route({
      method: 'POST',
      path: '/v2/email/configuration-sets/{ConfigurationSetName}/event-destinations',
      description:
        '<p>Create an event destination. <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p> <p>A single configuration set can include more than one event destination.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
        EventDestinationName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
          ),
        ),
        EventDestination: v.pipe(
          v.partial(
            v.object({
              Enabled: v.intersect([
                EnabledSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
                  ),
                ),
              ]),
              MatchingEventTypes: v.intersect([
                EventTypesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
                  ),
                ),
              ]),
              KinesisFirehoseDestination: v.intersect([
                KinesisFirehoseDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
                  ),
                ),
              ]),
              CloudWatchDestination: v.intersect([
                CloudWatchDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
                  ),
                ),
              ]),
              SnsDestination: v.intersect([
                SnsDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
                  ),
                ),
              ]),
              PinpointDestination: v.intersect([
                PinpointDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
          ),
        ),
      }),
    )
    .output(CreateConfigurationSetEventDestinationResponseSchema),
  getV2EmailContactListsContactListNameContacts: oc
    .route({
      method: 'GET',
      path: '/v2/email/contact-lists/{ContactListName}/contacts',
      description: 'Lists the contacts present in a specific contact list.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ContactListName: v.string(),
        PageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        NextToken: v.optional(v.string()),
        Filter: v.optional(
          v.pipe(
            v.partial(
              v.object({
                FilteredStatus: v.intersect([
                  SubscriptionStatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The status by which you are filtering: <code>OPT_IN</code> or <code>OPT_OUT</code>.',
                    ),
                  ),
                ]),
                TopicFilter: v.intersect([
                  TopicFilterSchema,
                  v.pipe(
                    v.any(),
                    v.description('Used for filtering by a specific topic preference.'),
                  ),
                ]),
              }),
            ),
            v.description('A filter that can be applied to a list of contacts.'),
          ),
        ),
      }),
    )
    .output(ListContactsResponseSchema),
  postV2EmailContactListsContactListNameContacts: oc
    .route({
      method: 'POST',
      path: '/v2/email/contact-lists/{ContactListName}/contacts',
      description:
        'Creates a contact, which is an end-user who is receiving the email, and adds them to a contact list.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ContactListName: v.string(),
        EmailAddress: v.pipe(v.string(), v.description("The contact's email address.")),
        TopicPreferences: v.optional(
          v.pipe(
            v.array(TopicPreferenceSchema),
            v.description(
              "The contact's preferences for being opted-in to or opted-out of topics.",
            ),
          ),
        ),
        UnsubscribeAll: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
            ),
          ),
        ),
        AttributesData: v.optional(
          v.pipe(v.string(), v.description('The attribute data attached to a contact.')),
        ),
      }),
    )
    .output(CreateContactResponseSchema),
  getV2EmailContactLists: oc
    .route({
      method: 'GET',
      path: '/v2/email/contact-lists',
      description: 'Lists all of the contact lists available.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListContactListsResponseSchema),
  postV2EmailContactLists: oc
    .route({
      method: 'POST',
      path: '/v2/email/contact-lists',
      description: 'Creates a contact list.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ContactListName: v.pipe(v.string(), v.description('The name of the contact list.')),
        Topics: v.optional(
          v.pipe(
            v.array(TopicSchema),
            v.description(
              'An interest group, theme, or label within a list. A contact list can have multiple topics.',
            ),
          ),
        ),
        Description: v.optional(
          v.pipe(v.string(), v.description('A description of what the contact list is about.')),
        ),
        Tags: v.optional(
          v.pipe(v.array(TagSchema), v.description('The tags associated with a contact list.')),
        ),
      }),
    )
    .output(CreateContactListResponseSchema),
  getV2EmailCustomVerificationEmailTemplates: oc
    .route({
      method: 'GET',
      path: '/v2/email/custom-verification-email-templates',
      description:
        '<p>Lists the existing custom verification email templates for your account in the current Amazon Web Services Region.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom">Using custom verification email templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        PageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ListCustomVerificationEmailTemplatesResponseSchema),
  postV2EmailCustomVerificationEmailTemplates: oc
    .route({
      method: 'POST',
      path: '/v2/email/custom-verification-email-templates',
      description:
        '<p>Creates a new custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom">Using custom verification email templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
        FromEmailAddress: v.pipe(
          v.string(),
          v.description('The email address that the custom verification email is sent from.'),
        ),
        TemplateSubject: v.pipe(v.string(), v.description('The subject line of the email.')),
        TemplateContent: v.pipe(
          v.string(),
          v.description('The content of the custom verification email template.'),
        ),
        SuccessRedirectionURL: v.pipe(
          v.string(),
          v.description(
            'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
          ),
        ),
        FailureRedirectionURL: v.pipe(
          v.string(),
          v.description(
            'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
          ),
        ),
      }),
    )
    .output(CreateCustomVerificationEmailTemplateResponseSchema),
  getV2EmailDedicatedIpPools: oc
    .route({
      method: 'GET',
      path: '/v2/email/dedicated-ip-pools',
      description:
        'List all of the dedicated IP pools that exist in your Amazon Web Services account in the current Region.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        PageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ListDedicatedIpPoolsResponseSchema),
  postV2EmailDedicatedIpPools: oc
    .route({
      method: 'POST',
      path: '/v2/email/dedicated-ip-pools',
      description:
        'Create a new pool of dedicated IP addresses. A pool can include one or more dedicated IP addresses that are associated with your Amazon Web Services account. You can associate a pool with a configuration set. When you send an email that uses that configuration set, the message is sent from one of the addresses in the associated pool.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')),
        Tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description(
              'An object that defines the tags (keys and values) that you want to associate with the pool.',
            ),
          ),
        ),
        ScalingMode: v.optional(
          v.pipe(v.picklist(['STANDARD', 'MANAGED']), v.description('The type of scaling mode.')),
        ),
      }),
    )
    .output(CreateDedicatedIpPoolResponseSchema),
  postV2EmailDeliverabilityDashboardTest: oc
    .route({
      method: 'POST',
      path: '/v2/email/deliverability-dashboard/test',
      description:
        'Create a new predictive inbox placement test. Predictive inbox placement tests can help you predict how your messages will be handled by various email providers around the world. When you perform a predictive inbox placement test, you provide a sample message that contains the content that you plan to send to your customers. Amazon SES then sends that message to special email addresses spread across several major email providers. After about 24 hours, the test is complete, and you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ReportName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A name that helps you identify a report generated by the Deliverability dashboard.',
            ),
          ),
        ),
        FromEmailAddress: v.pipe(
          v.string(),
          v.description(
            'The email address that the predictive inbox placement test email was sent from.',
          ),
        ),
        Content: v.pipe(
          v.partial(
            v.object({
              Simple: v.intersect([
                MessageSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The simple email message. The message consists of a subject and a message body.',
                  ),
                ),
              ]),
              Raw: v.intersect([
                RawMessageSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
                  ),
                ),
              ]),
              Template: v.intersect([
                TemplateSchema,
                v.pipe(v.any(), v.description('The template to use for the email message.')),
              ]),
            }),
          ),
          v.description(
            'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description(
              'An array of objects that define the tags (keys and values) that you want to associate with the predictive inbox placement test.',
            ),
          ),
        ),
      }),
    )
    .output(CreateDeliverabilityTestReportResponseSchema),
  getV2EmailIdentities: oc
    .route({
      method: 'GET',
      path: '/v2/email/identities',
      description:
        "Returns a list of all of the email identities that are associated with your Amazon Web Services account. An identity can be either an email address or a domain. This operation returns identities that are verified as well as those that aren't. This operation returns identities that are associated with Amazon SES and Amazon Pinpoint.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        PageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ListEmailIdentitiesResponseSchema),
  postV2EmailIdentities: oc
    .route({
      method: 'POST',
      path: '/v2/email/identities',
      description:
        "<p>Starts the process of verifying an email identity. An <i>identity</i> is an email address or domain that you use when you send email. Before you can use an identity to send email, you first have to verify it. By verifying an identity, you demonstrate that you're the owner of the identity, and that you've given Amazon SES API v2 permission to send email from the identity.</p> <p>When you verify an email address, Amazon SES sends an email to the address. Your email address is verified as soon as you follow the link in the verification email. </p> <p>When you verify a domain without specifying the <code>DkimSigningAttributes</code> object, this operation provides a set of DKIM tokens. You can convert these tokens into CNAME records, which you then add to the DNS configuration for your domain. Your domain is verified when Amazon SES detects these records in the DNS configuration for your domain. This verification method is known as <a href=\"https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html\">Easy DKIM</a>.</p> <p>Alternatively, you can perform the verification process by providing your own public-private key pair. This verification method is known as Bring Your Own DKIM (BYODKIM). To use BYODKIM, your call to the <code>CreateEmailIdentity</code> operation has to include the <code>DkimSigningAttributes</code> object. When you specify this object, you provide a selector (a component of the DNS record name that identifies the public key to use for DKIM authentication) and a private key.</p> <p>When you verify a domain, this operation provides a set of DKIM tokens, which you can convert into CNAME tokens. You add these CNAME tokens to the DNS configuration for your domain. Your domain is verified when Amazon SES detects these records in the DNS configuration for your domain. For some DNS providers, it can take 72 hours or more to complete the domain verification process.</p> <p>Additionally, you can associate an existing configuration set with the email identity that you're verifying.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        EmailIdentity: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The email address or domain to verify.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description(
              'An array of objects that define the tags (keys and values) to associate with the email identity.',
            ),
          ),
        ),
        DkimSigningAttributes: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DomainSigningSelector: v.intersect([
                  SelectorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
                    ),
                  ),
                ]),
                DomainSigningPrivateKey: v.intersect([
                  PrivateKeySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>[Bring Your Own DKIM] A private key that's used to generate a DKIM signature.</p> <p>The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.</p>",
                    ),
                  ),
                ]),
                NextSigningKeyLength: v.intersect([
                  DkimSigningKeyLengthSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
            ),
          ),
        ),
        ConfigurationSetName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
            ),
          ),
        ),
      }),
    )
    .output(CreateEmailIdentityResponseSchema),
  postV2EmailIdentitiesEmailIdentityPoliciesPolicyName: oc
    .route({
      method: 'POST',
      path: '/v2/email/identities/{EmailIdentity}/policies/{PolicyName}',
      description:
        '<p>Creates the specified sending authorization policy for the given identity (an email address or a domain).</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)),
        PolicyName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
          ),
        ),
        Policy: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
      }),
    )
    .output(CreateEmailIdentityPolicyResponseSchema),
  putV2EmailIdentitiesEmailIdentityPoliciesPolicyName: oc
    .route({
      method: 'PUT',
      path: '/v2/email/identities/{EmailIdentity}/policies/{PolicyName}',
      description:
        '<p>Updates the specified sending authorization policy for the given identity (an email address or a domain). This API returns successfully even if a policy with the specified name does not exist.</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)),
        PolicyName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
          ),
        ),
        Policy: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
      }),
    )
    .output(UpdateEmailIdentityPolicyResponseSchema),
  deleteV2EmailIdentitiesEmailIdentityPoliciesPolicyName: oc
    .route({
      method: 'DELETE',
      path: '/v2/email/identities/{EmailIdentity}/policies/{PolicyName}',
      description:
        '<p>Deletes the specified sending authorization policy for the given identity (an email address or a domain). This API returns successfully even if a policy with the specified name does not exist.</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)),
        PolicyName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
          ),
        ),
      }),
    )
    .output(DeleteEmailIdentityPolicyResponseSchema),
  getV2EmailTemplates: oc
    .route({
      method: 'GET',
      path: '/v2/email/templates',
      description:
        '<p>Lists the email templates present in your Amazon SES account in the current Amazon Web Services Region.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        PageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ListEmailTemplatesResponseSchema),
  postV2EmailTemplates: oc
    .route({
      method: 'POST',
      path: '/v2/email/templates',
      description:
        '<p>Creates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
        TemplateContent: v.pipe(
          v.partial(
            v.object({
              Subject: v.intersect([
                EmailTemplateSubjectSchema,
                v.pipe(v.any(), v.description('The subject line of the email.')),
              ]),
              Text: v.intersect([
                EmailTemplateTextSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The email body that will be visible to recipients whose email clients do not display HTML.',
                  ),
                ),
              ]),
              Html: v.intersect([
                EmailTemplateHtmlSchema,
                v.pipe(v.any(), v.description('The HTML body of the email.')),
              ]),
            }),
          ),
          v.description(
            'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
          ),
        ),
      }),
    )
    .output(CreateEmailTemplateResponseSchema),
  getV2EmailImportJobs: oc
    .route({
      method: 'GET',
      path: '/v2/email/import-jobs',
      description: 'Lists all of the import jobs.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        PageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        ImportDestinationType: v.optional(
          v.pipe(
            v.picklist(['SUPPRESSION_LIST', 'CONTACT_LIST']),
            v.description(
              'The destination of the import job, which can be used to list import jobs that have a certain <code>ImportDestinationType</code>.',
            ),
          ),
        ),
      }),
    )
    .output(ListImportJobsResponseSchema),
  postV2EmailImportJobs: oc
    .route({
      method: 'POST',
      path: '/v2/email/import-jobs',
      description: 'Creates an import job for a data destination.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ImportDestination: v.pipe(
          v.partial(
            v.object({
              SuppressionListDestination: v.intersect([
                SuppressionListDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that contains the action of the import job towards suppression list.',
                  ),
                ),
              ]),
              ContactListDestination: v.intersect([
                ContactListDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that contains the action of the import job towards a contact list.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'An object that contains details about the resource destination the import job is going to target.',
          ),
        ),
        ImportDataSource: v.pipe(
          v.partial(
            v.object({
              S3Url: v.intersect([
                S3UrlSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An Amazon S3 URL in the format s3://<i>&lt;bucket_name&gt;</i>/<i>&lt;object&gt;</i>.',
                  ),
                ),
              ]),
              DataFormat: v.intersect([
                DataFormatSchema,
                v.pipe(v.any(), v.description("The data format of the import job's data source.")),
              ]),
            }),
          ),
          v.description('An object that contains details about the data source of the import job.'),
        ),
      }),
    )
    .output(CreateImportJobResponseSchema),
  getV2EmailConfigurationSetsConfigurationSetName: oc
    .route({
      method: 'GET',
      path: '/v2/email/configuration-sets/{ConfigurationSetName}',
      description:
        "<p>Get information about an existing configuration set, including the dedicated IP pool that it's associated with, whether or not it's enabled for sending email, and more.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
      }),
    )
    .output(GetConfigurationSetResponseSchema),
  deleteV2EmailConfigurationSetsConfigurationSetName: oc
    .route({
      method: 'DELETE',
      path: '/v2/email/configuration-sets/{ConfigurationSetName}',
      description:
        '<p>Delete an existing configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
      }),
    )
    .output(DeleteConfigurationSetResponseSchema),
  putV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName: oc
    .route({
      method: 'PUT',
      path: '/v2/email/configuration-sets/{ConfigurationSetName}/event-destinations/{EventDestinationName}',
      description:
        '<p>Update the configuration of an event destination for a configuration set.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
        EventDestinationName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
          ),
        ),
        EventDestination: v.pipe(
          v.partial(
            v.object({
              Enabled: v.intersect([
                EnabledSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
                  ),
                ),
              ]),
              MatchingEventTypes: v.intersect([
                EventTypesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
                  ),
                ),
              ]),
              KinesisFirehoseDestination: v.intersect([
                KinesisFirehoseDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
                  ),
                ),
              ]),
              CloudWatchDestination: v.intersect([
                CloudWatchDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
                  ),
                ),
              ]),
              SnsDestination: v.intersect([
                SnsDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
                  ),
                ),
              ]),
              PinpointDestination: v.intersect([
                PinpointDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
          ),
        ),
      }),
    )
    .output(UpdateConfigurationSetEventDestinationResponseSchema),
  deleteV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName: oc
    .route({
      method: 'DELETE',
      path: '/v2/email/configuration-sets/{ConfigurationSetName}/event-destinations/{EventDestinationName}',
      description:
        '<p>Delete an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
        EventDestinationName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
          ),
        ),
      }),
    )
    .output(DeleteConfigurationSetEventDestinationResponseSchema),
  getV2EmailContactListsContactListNameContactsEmailAddress: oc
    .route({
      method: 'GET',
      path: '/v2/email/contact-lists/{ContactListName}/contacts/{EmailAddress}',
      description: 'Returns a contact from a contact list.',
      successDescription: 'Success',
    })
    .input(v.object({ ContactListName: v.string(), EmailAddress: v.string() }))
    .output(GetContactResponseSchema),
  putV2EmailContactListsContactListNameContactsEmailAddress: oc
    .route({
      method: 'PUT',
      path: '/v2/email/contact-lists/{ContactListName}/contacts/{EmailAddress}',
      description:
        "Updates a contact's preferences for a list. It is not necessary to specify all existing topic preferences in the TopicPreferences object, just the ones that need updating.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        ContactListName: v.string(),
        EmailAddress: v.string(),
        TopicPreferences: v.optional(
          v.pipe(
            v.array(TopicPreferenceSchema),
            v.description(
              "The contact's preference for being opted-in to or opted-out of a topic.",
            ),
          ),
        ),
        UnsubscribeAll: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
            ),
          ),
        ),
        AttributesData: v.optional(
          v.pipe(v.string(), v.description('The attribute data attached to a contact.')),
        ),
      }),
    )
    .output(UpdateContactResponseSchema),
  deleteV2EmailContactListsContactListNameContactsEmailAddress: oc
    .route({
      method: 'DELETE',
      path: '/v2/email/contact-lists/{ContactListName}/contacts/{EmailAddress}',
      description: 'Removes a contact from a contact list.',
      successDescription: 'Success',
    })
    .input(v.object({ ContactListName: v.string(), EmailAddress: v.string() }))
    .output(DeleteContactResponseSchema),
  getV2EmailContactListsContactListName: oc
    .route({
      method: 'GET',
      path: '/v2/email/contact-lists/{ContactListName}',
      description:
        'Returns contact list metadata. It does not return any information about the contacts present in the list.',
      successDescription: 'Success',
    })
    .input(v.object({ ContactListName: v.string() }))
    .output(GetContactListResponseSchema),
  putV2EmailContactListsContactListName: oc
    .route({
      method: 'PUT',
      path: '/v2/email/contact-lists/{ContactListName}',
      description: 'Updates contact list metadata. This operation does a complete replacement.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ContactListName: v.string(),
        Topics: v.optional(
          v.pipe(
            v.array(TopicSchema),
            v.description(
              'An interest group, theme, or label within a list. A contact list can have multiple topics.',
            ),
          ),
        ),
        Description: v.optional(
          v.pipe(v.string(), v.description('A description of what the contact list is about.')),
        ),
      }),
    )
    .output(UpdateContactListResponseSchema),
  deleteV2EmailContactListsContactListName: oc
    .route({
      method: 'DELETE',
      path: '/v2/email/contact-lists/{ContactListName}',
      description: 'Deletes a contact list and all of the contacts on that list.',
      successDescription: 'Success',
    })
    .input(v.object({ ContactListName: v.string() }))
    .output(DeleteContactListResponseSchema),
  getV2EmailCustomVerificationEmailTemplatesTemplateName: oc
    .route({
      method: 'GET',
      path: '/v2/email/custom-verification-email-templates/{TemplateName}',
      description:
        '<p>Returns the custom email verification template for the template name you specify.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom">Using custom verification email templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
      }),
    )
    .output(GetCustomVerificationEmailTemplateResponseSchema),
  putV2EmailCustomVerificationEmailTemplatesTemplateName: oc
    .route({
      method: 'PUT',
      path: '/v2/email/custom-verification-email-templates/{TemplateName}',
      description:
        '<p>Updates an existing custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom">Using custom verification email templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
        FromEmailAddress: v.pipe(
          v.string(),
          v.description('The email address that the custom verification email is sent from.'),
        ),
        TemplateSubject: v.pipe(v.string(), v.description('The subject line of the email.')),
        TemplateContent: v.pipe(
          v.string(),
          v.description('The content of the custom verification email template.'),
        ),
        SuccessRedirectionURL: v.pipe(
          v.string(),
          v.description(
            'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
          ),
        ),
        FailureRedirectionURL: v.pipe(
          v.string(),
          v.description(
            'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
          ),
        ),
      }),
    )
    .output(UpdateCustomVerificationEmailTemplateResponseSchema),
  deleteV2EmailCustomVerificationEmailTemplatesTemplateName: oc
    .route({
      method: 'DELETE',
      path: '/v2/email/custom-verification-email-templates/{TemplateName}',
      description:
        '<p>Deletes an existing custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom">Using custom verification email templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
      }),
    )
    .output(DeleteCustomVerificationEmailTemplateResponseSchema),
  getV2EmailDedicatedIpPoolsPoolName: oc
    .route({
      method: 'GET',
      path: '/v2/email/dedicated-ip-pools/{PoolName}',
      description: 'Retrieve information about the dedicated pool.',
      successDescription: 'Success',
    })
    .input(
      v.object({ PoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')) }),
    )
    .output(GetDedicatedIpPoolResponseSchema),
  deleteV2EmailDedicatedIpPoolsPoolName: oc
    .route({
      method: 'DELETE',
      path: '/v2/email/dedicated-ip-pools/{PoolName}',
      description: 'Delete a dedicated IP pool.',
      successDescription: 'Success',
    })
    .input(
      v.object({ PoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')) }),
    )
    .output(DeleteDedicatedIpPoolResponseSchema),
  getV2EmailIdentitiesEmailIdentity: oc
    .route({
      method: 'GET',
      path: '/v2/email/identities/{EmailIdentity}',
      description:
        "Provides information about a specific identity, including the identity's verification status, sending authorization policies, its DKIM authentication status, and its custom Mail-From settings.",
      successDescription: 'Success',
    })
    .input(v.object({ EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)) }))
    .output(GetEmailIdentityResponseSchema),
  deleteV2EmailIdentitiesEmailIdentity: oc
    .route({
      method: 'DELETE',
      path: '/v2/email/identities/{EmailIdentity}',
      description:
        'Deletes an email identity. An identity can be either an email address or a domain name.',
      successDescription: 'Success',
    })
    .input(v.object({ EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)) }))
    .output(DeleteEmailIdentityResponseSchema),
  getV2EmailTemplatesTemplateName: oc
    .route({
      method: 'GET',
      path: '/v2/email/templates/{TemplateName}',
      description:
        '<p>Displays the template object (which includes the subject line, HTML part and text part) for the template you specify.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
      }),
    )
    .output(GetEmailTemplateResponseSchema),
  putV2EmailTemplatesTemplateName: oc
    .route({
      method: 'PUT',
      path: '/v2/email/templates/{TemplateName}',
      description:
        '<p>Updates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
        TemplateContent: v.pipe(
          v.partial(
            v.object({
              Subject: v.intersect([
                EmailTemplateSubjectSchema,
                v.pipe(v.any(), v.description('The subject line of the email.')),
              ]),
              Text: v.intersect([
                EmailTemplateTextSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The email body that will be visible to recipients whose email clients do not display HTML.',
                  ),
                ),
              ]),
              Html: v.intersect([
                EmailTemplateHtmlSchema,
                v.pipe(v.any(), v.description('The HTML body of the email.')),
              ]),
            }),
          ),
          v.description(
            'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
          ),
        ),
      }),
    )
    .output(UpdateEmailTemplateResponseSchema),
  deleteV2EmailTemplatesTemplateName: oc
    .route({
      method: 'DELETE',
      path: '/v2/email/templates/{TemplateName}',
      description:
        '<p>Deletes an email template.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
      }),
    )
    .output(DeleteEmailTemplateResponseSchema),
  getV2EmailSuppressionAddressesEmailAddress: oc
    .route({
      method: 'GET',
      path: '/v2/email/suppression/addresses/{EmailAddress}',
      description:
        "Retrieves information about a specific email address that's on the suppression list for your account.",
      successDescription: 'Success',
    })
    .input(v.object({ EmailAddress: v.string() }))
    .output(GetSuppressedDestinationResponseSchema),
  deleteV2EmailSuppressionAddressesEmailAddress: oc
    .route({
      method: 'DELETE',
      path: '/v2/email/suppression/addresses/{EmailAddress}',
      description: 'Removes an email address from the suppression list for your account.',
      successDescription: 'Success',
    })
    .input(v.object({ EmailAddress: v.string() }))
    .output(DeleteSuppressedDestinationResponseSchema),
  getV2EmailAccount: oc
    .route({
      method: 'GET',
      path: '/v2/email/account',
      description:
        'Obtain information about the email-sending status and capabilities of your Amazon SES account in the current Amazon Web Services Region.',
      successDescription: 'Success',
    })
    .output(GetAccountResponseSchema),
  getV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNames: oc
    .route({
      method: 'GET',
      path: '/v2/email/deliverability-dashboard/blacklist-report#BlacklistItemNames',
      description: 'Retrieve a list of the blacklists that your dedicated IP addresses appear on.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        BlacklistItemNames: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(BlacklistItemNameSchema),
        ),
      }),
    )
    .output(GetBlacklistReportsResponseSchema),
  getV2EmailDedicatedIpsIP: oc
    .route({
      method: 'GET',
      path: '/v2/email/dedicated-ips/{IP}',
      description:
        "Get information about a dedicated IP address, including the name of the dedicated IP pool that it's associated with, as well information about the automatic warm-up process for the address.",
      successDescription: 'Success',
    })
    .input(v.object({ IP: v.pipe(v.string(), v.description('An IPv4 address.')) }))
    .output(GetDedicatedIpResponseSchema),
  getV2EmailDedicatedIps: oc
    .route({
      method: 'GET',
      path: '/v2/email/dedicated-ips',
      description:
        'List the dedicated IP addresses that are associated with your Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PoolName: v.optional(v.pipe(v.string(), v.description('The name of a dedicated IP pool.'))),
        NextToken: v.optional(v.string()),
        PageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(GetDedicatedIpsResponseSchema),
  getV2EmailDeliverabilityDashboard: oc
    .route({
      method: 'GET',
      path: '/v2/email/deliverability-dashboard',
      description:
        '<p>Retrieve information about the status of the Deliverability dashboard for your account. When the Deliverability dashboard is enabled, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon SES and other Amazon Web Services services. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/ses/pricing/">Amazon SES Pricing</a>.</p>',
      successDescription: 'Success',
    })
    .output(GetDeliverabilityDashboardOptionsResponseSchema),
  putV2EmailDeliverabilityDashboard: oc
    .route({
      method: 'PUT',
      path: '/v2/email/deliverability-dashboard',
      description:
        '<p>Enable or disable the Deliverability dashboard. When you enable the Deliverability dashboard, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon SES and other Amazon Web Services services. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/ses/pricing/">Amazon SES Pricing</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DashboardEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Specifies whether to enable the Deliverability dashboard. To enable the dashboard, set this value to <code>true</code>.',
          ),
        ),
        SubscribedDomains: v.optional(
          v.pipe(
            v.array(DomainDeliverabilityTrackingOptionSchema),
            v.description(
              'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
            ),
          ),
        ),
      }),
    )
    .output(PutDeliverabilityDashboardOptionResponseSchema),
  getV2EmailDeliverabilityDashboardTestReportsReportId: oc
    .route({
      method: 'GET',
      path: '/v2/email/deliverability-dashboard/test-reports/{ReportId}',
      description: 'Retrieve the results of a predictive inbox placement test.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ReportId: v.pipe(
          v.string(),
          v.description('A unique string that identifies a Deliverability dashboard report.'),
        ),
      }),
    )
    .output(GetDeliverabilityTestReportResponseSchema),
  getV2EmailDeliverabilityDashboardCampaignsCampaignId: oc
    .route({
      method: 'GET',
      path: '/v2/email/deliverability-dashboard/campaigns/{CampaignId}',
      description:
        'Retrieve all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for.',
      successDescription: 'Success',
    })
    .input(v.object({ CampaignId: v.string() }))
    .output(GetDomainDeliverabilityCampaignResponseSchema),
  getV2EmailDeliverabilityDashboardStatisticsReportDomainStartDateEndDate: oc
    .route({
      method: 'GET',
      path: '/v2/email/deliverability-dashboard/statistics-report/{Domain}#StartDate&EndDate',
      description:
        'Retrieve inbox placement and engagement rates for the domains that you use to send email.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Domain: v.pipe(v.string(), v.minCodePoints(1)),
        StartDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        EndDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(GetDomainStatisticsReportResponseSchema),
  getV2EmailIdentitiesEmailIdentityPolicies: oc
    .route({
      method: 'GET',
      path: '/v2/email/identities/{EmailIdentity}/policies',
      description:
        '<p>Returns the requested sending authorization policies for the given identity (an email address or a domain). The policies are returned as a map of policy names to policy contents. You can retrieve a maximum of 20 policies at a time.</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)) }))
    .output(GetEmailIdentityPoliciesResponseSchema),
  getV2EmailImportJobsJobId: oc
    .route({
      method: 'GET',
      path: '/v2/email/import-jobs/{JobId}',
      description: 'Provides information about an import job.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        JobId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('A string that represents the import job ID.'),
        ),
      }),
    )
    .output(GetImportJobResponseSchema),
  getV2EmailDeliverabilityDashboardTestReports: oc
    .route({
      method: 'GET',
      path: '/v2/email/deliverability-dashboard/test-reports',
      description:
        "Show a list of the predictive inbox placement tests that you've performed, regardless of their statuses. For predictive inbox placement tests that are complete, you can use the <code>GetDeliverabilityTestReport</code> operation to view the results.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        PageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ListDeliverabilityTestReportsResponseSchema),
  getV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDate: oc
    .route({
      method: 'GET',
      path: '/v2/email/deliverability-dashboard/domains/{SubscribedDomain}/campaigns#StartDate&EndDate',
      description:
        'Retrieve deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard for the domain.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        SubscribedDomain: v.string(),
        StartDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        EndDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        NextToken: v.optional(v.string()),
        PageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ListDomainDeliverabilityCampaignsResponseSchema),
  postV2EmailVdmRecommendations: oc
    .route({
      method: 'POST',
      path: '/v2/email/vdm/recommendations',
      description:
        '<p>Lists the recommendations present in your Amazon SES account in the current Amazon Web Services Region.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PageSize: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Filter: v.optional(
          v.pipe(
            v.record(v.string(), ListRecommendationFilterValueSchema),
            v.description(
              'An object that contains mapping between <code>ListRecommendationsFilterKey</code> and <code>ListRecommendationFilterValue</code> to filter by.',
            ),
          ),
        ),
      }),
    )
    .output(ListRecommendationsResponseSchema),
  getV2EmailSuppressionAddresses: oc
    .route({
      method: 'GET',
      path: '/v2/email/suppression/addresses',
      description:
        'Retrieves a list of email addresses that are on the suppression list for your account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Reason: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SuppressionListReasonSchema),
          ),
        ),
        StartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        EndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        NextToken: v.optional(v.string()),
        PageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ListSuppressedDestinationsResponseSchema),
  putV2EmailSuppressionAddresses: oc
    .route({
      method: 'PUT',
      path: '/v2/email/suppression/addresses',
      description: 'Adds an email address to the suppression list for your account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EmailAddress: v.pipe(
          v.string(),
          v.description(
            'The email address that should be added to the suppression list for your account.',
          ),
        ),
        Reason: v.pipe(
          v.picklist(['BOUNCE', 'COMPLAINT']),
          v.description(
            '<p>The reason that the address was added to the suppression list for your account. The value can be one of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a hard bounce.</p> </li> </ul>',
          ),
        ),
      }),
    )
    .output(PutSuppressedDestinationResponseSchema),
  getV2EmailTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/v2/email/tags#ResourceArn',
      description:
        'Retrieve a list of the tags (keys and values) that are associated with a specified resource. A <i>tag</i> is a label that you optionally define and associate with a resource. Each tag consists of a required <i>tag key</i> and an optional associated <i>tag value</i>. A tag key is a general label that acts as a category for more specific tag values. A tag value acts as a descriptor within a tag key.',
      successDescription: 'Success',
    })
    .input(v.object({ ResourceArn: v.string() }))
    .output(ListTagsForResourceResponseSchema),
  putV2EmailAccountDedicatedIpsWarmup: oc
    .route({
      method: 'PUT',
      path: '/v2/email/account/dedicated-ips/warmup',
      description: 'Enable or disable the automatic warm-up feature for dedicated IP addresses.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          AutoWarmupEnabled: v.pipe(
            v.boolean(),
            v.description(
              'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon SES account in the current Amazon Web Services Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
            ),
          ),
        }),
      ),
    )
    .output(PutAccountDedicatedIpWarmupAttributesResponseSchema),
  postV2EmailAccountDetails: oc
    .route({
      method: 'POST',
      path: '/v2/email/account/details',
      description: 'Update your Amazon SES account details.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MailType: v.pipe(
          v.picklist(['MARKETING', 'TRANSACTIONAL']),
          v.description('The type of email your account will send.'),
        ),
        WebsiteURL: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(([^:\/?#]+):)?(\/\/([^\/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/),
            v.minCodePoints(1),
            v.maxCodePoints(1000),
          ),
          v.description(
            'The URL of your website. This information helps us better understand the type of content that you plan to send.',
          ),
        ),
        ContactLanguage: v.optional(
          v.pipe(
            v.picklist(['EN', 'JA']),
            v.description('The language you would prefer to be contacted with.'),
          ),
        ),
        UseCaseDescription: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5000)),
          v.description('A description of the types of email that you plan to send.'),
        ),
        AdditionalContactEmailAddresses: v.optional(
          v.pipe(
            v.pipe(v.array(AdditionalContactEmailAddressSchema), v.minLength(1), v.maxLength(4)),
            v.description(
              'Additional email addresses that you would like to be notified regarding Amazon SES matters.',
            ),
          ),
        ),
        ProductionAccessEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '<p>Indicates whether or not your account should have production access in the current Amazon Web Services Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
            ),
          ),
        ),
      }),
    )
    .output(PutAccountDetailsResponseSchema),
  putV2EmailAccountSending: oc
    .route({
      method: 'PUT',
      path: '/v2/email/account/sending',
      description: 'Enable or disable the ability of your account to send email.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          SendingEnabled: v.pipe(
            v.boolean(),
            v.description(
              "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If Amazon Web Services paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
            ),
          ),
        }),
      ),
    )
    .output(PutAccountSendingAttributesResponseSchema),
  putV2EmailAccountSuppression: oc
    .route({
      method: 'PUT',
      path: '/v2/email/account/suppression',
      description: 'Change the settings for the account-level suppression list.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          SuppressedReasons: v.pipe(
            v.array(SuppressionListReasonSchema),
            v.description(
              '<p>A list that contains the reasons that email addresses will be automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
            ),
          ),
        }),
      ),
    )
    .output(PutAccountSuppressionAttributesResponseSchema),
  putV2EmailAccountVdm: oc
    .route({
      method: 'PUT',
      path: '/v2/email/account/vdm',
      description:
        '<p>Update your Amazon SES account VDM attributes.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        VdmAttributes: v.pipe(
          v.partial(
            v.object({
              VdmEnabled: v.intersect([
                FeatureStatusSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Specifies the status of your VDM configuration. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables VDM for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables VDM for your account.</p> </li> </ul>',
                  ),
                ),
              ]),
              DashboardAttributes: v.intersect([
                DashboardAttributesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
                  ),
                ),
              ]),
              GuardianAttributes: v.intersect([
                GuardianAttributesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The VDM attributes that apply to your Amazon SES account.'),
        ),
      }),
    )
    .output(PutAccountVdmAttributesResponseSchema),
  putV2EmailConfigurationSetsConfigurationSetNameDeliveryOptions: oc
    .route({
      method: 'PUT',
      path: '/v2/email/configuration-sets/{ConfigurationSetName}/delivery-options',
      description:
        'Associate a configuration set with a dedicated IP pool. You can use dedicated IP pools to create groups of dedicated IP addresses for sending specific types of email.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
        TlsPolicy: v.optional(
          v.pipe(
            v.picklist(['REQUIRE', 'OPTIONAL']),
            v.description(
              "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
            ),
          ),
        ),
        SendingPoolName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the dedicated IP pool to associate with the configuration set.',
            ),
          ),
        ),
      }),
    )
    .output(PutConfigurationSetDeliveryOptionsResponseSchema),
  putV2EmailConfigurationSetsConfigurationSetNameReputationOptions: oc
    .route({
      method: 'PUT',
      path: '/v2/email/configuration-sets/{ConfigurationSetName}/reputation-options',
      description:
        'Enable or disable collection of reputation metrics for emails that you send using a particular configuration set in a specific Amazon Web Services Region.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
        ReputationMetricsEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
            ),
          ),
        ),
      }),
    )
    .output(PutConfigurationSetReputationOptionsResponseSchema),
  putV2EmailConfigurationSetsConfigurationSetNameSending: oc
    .route({
      method: 'PUT',
      path: '/v2/email/configuration-sets/{ConfigurationSetName}/sending',
      description:
        'Enable or disable email sending for messages that use a particular configuration set in a specific Amazon Web Services Region.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
        SendingEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
            ),
          ),
        ),
      }),
    )
    .output(PutConfigurationSetSendingOptionsResponseSchema),
  putV2EmailConfigurationSetsConfigurationSetNameSuppressionOptions: oc
    .route({
      method: 'PUT',
      path: '/v2/email/configuration-sets/{ConfigurationSetName}/suppression-options',
      description: 'Specify the account suppression list preferences for a configuration set.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
        SuppressedReasons: v.optional(
          v.pipe(
            v.array(SuppressionListReasonSchema),
            v.description(
              '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
            ),
          ),
        ),
      }),
    )
    .output(PutConfigurationSetSuppressionOptionsResponseSchema),
  putV2EmailConfigurationSetsConfigurationSetNameTrackingOptions: oc
    .route({
      method: 'PUT',
      path: '/v2/email/configuration-sets/{ConfigurationSetName}/tracking-options',
      description:
        'Specify a custom domain to use for open and click tracking elements in email that you send.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
        CustomRedirectDomain: v.optional(
          v.pipe(
            v.string(),
            v.description('The domain to use for tracking open and click events.'),
          ),
        ),
      }),
    )
    .output(PutConfigurationSetTrackingOptionsResponseSchema),
  putV2EmailConfigurationSetsConfigurationSetNameVdmOptions: oc
    .route({
      method: 'PUT',
      path: '/v2/email/configuration-sets/{ConfigurationSetName}/vdm-options',
      description:
        '<p>Specify VDM preferences for email that you send using the configuration set.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
        VdmOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DashboardOptions: v.intersect([
                  DashboardOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
                    ),
                  ),
                ]),
                GuardianOptions: v.intersect([
                  GuardianOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
            ),
          ),
        ),
      }),
    )
    .output(PutConfigurationSetVdmOptionsResponseSchema),
  putV2EmailDedicatedIpsIPPool: oc
    .route({
      method: 'PUT',
      path: '/v2/email/dedicated-ips/{IP}/pool',
      description:
        '<p>Move a dedicated IP address to an existing dedicated IP pool.</p> <note> <p>The dedicated IP address that you specify must already exist, and must be associated with your Amazon Web Services account. </p> <p>The dedicated IP pool you specify must already exist. You can create a new pool by using the <code>CreateDedicatedIpPool</code> operation.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        IP: v.pipe(v.string(), v.description('An IPv4 address.')),
        DestinationPoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')),
      }),
    )
    .output(PutDedicatedIpInPoolResponseSchema),
  putV2EmailDedicatedIpPoolsPoolNameScaling: oc
    .route({
      method: 'PUT',
      path: '/v2/email/dedicated-ip-pools/{PoolName}/scaling',
      description:
        '<p>Used to convert a dedicated IP pool to a different scaling mode.</p> <note> <p> <code>MANAGED</code> pools cannot be converted to <code>STANDARD</code> scaling mode.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')),
        ScalingMode: v.pipe(
          v.picklist(['STANDARD', 'MANAGED']),
          v.description(
            '<p>The scaling mode to apply to the dedicated IP pool.</p> <note> <p>Changing the scaling mode from <code>MANAGED</code> to <code>STANDARD</code> is not supported.</p> </note>',
          ),
        ),
      }),
    )
    .output(PutDedicatedIpPoolScalingAttributesResponseSchema),
  putV2EmailDedicatedIpsIPWarmup: oc
    .route({
      method: 'PUT',
      path: '/v2/email/dedicated-ips/{IP}/warmup',
      description: '<p/>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        IP: v.pipe(v.string(), v.description('An IPv4 address.')),
        WarmupPercentage: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The warm-up percentage that you want to associate with the dedicated IP address.',
          ),
        ),
      }),
    )
    .output(PutDedicatedIpWarmupAttributesResponseSchema),
  putV2EmailIdentitiesEmailIdentityConfigurationSet: oc
    .route({
      method: 'PUT',
      path: '/v2/email/identities/{EmailIdentity}/configuration-set',
      description: 'Used to associate a configuration set with an email identity.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)),
        ConfigurationSetName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
            ),
          ),
        ),
      }),
    )
    .output(PutEmailIdentityConfigurationSetAttributesResponseSchema),
  putV2EmailIdentitiesEmailIdentityDkim: oc
    .route({
      method: 'PUT',
      path: '/v2/email/identities/{EmailIdentity}/dkim',
      description: 'Used to enable or disable DKIM authentication for an email identity.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)),
        SigningEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that are sent from the identity are signed using DKIM. If you set this value to <code>false</code>, your messages are sent without DKIM signing.</p>',
            ),
          ),
        ),
      }),
    )
    .output(PutEmailIdentityDkimAttributesResponseSchema),
  putV1EmailIdentitiesEmailIdentityDkimSigning: oc
    .route({
      method: 'PUT',
      path: '/v1/email/identities/{EmailIdentity}/dkim/signing',
      description:
        '<p>Used to configure or change the DKIM authentication settings for an email domain identity. You can use this operation to do any of the following:</p> <ul> <li> <p>Update the signing attributes for an identity that uses Bring Your Own DKIM (BYODKIM).</p> </li> <li> <p>Update the key length that should be used for Easy DKIM.</p> </li> <li> <p>Change from using no DKIM authentication to using Easy DKIM.</p> </li> <li> <p>Change from using no DKIM authentication to using BYODKIM.</p> </li> <li> <p>Change from using Easy DKIM to using BYODKIM.</p> </li> <li> <p>Change from using BYODKIM to using Easy DKIM.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)),
        SigningAttributesOrigin: v.pipe(
          v.picklist(['AWS_SES', 'EXTERNAL']),
          v.description(
            '<p>The method to use to configure DKIM for the identity. There are the following possible values:</p> <ul> <li> <p> <code>AWS_SES</code> – Configure DKIM for the identity by using <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> </li> <li> <p> <code>EXTERNAL</code> – Configure DKIM for the identity by using Bring Your Own DKIM (BYODKIM).</p> </li> </ul>',
          ),
        ),
        SigningAttributes: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DomainSigningSelector: v.intersect([
                  SelectorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
                    ),
                  ),
                ]),
                DomainSigningPrivateKey: v.intersect([
                  PrivateKeySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>[Bring Your Own DKIM] A private key that's used to generate a DKIM signature.</p> <p>The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.</p>",
                    ),
                  ),
                ]),
                NextSigningKeyLength: v.intersect([
                  DkimSigningKeyLengthSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
            ),
          ),
        ),
      }),
    )
    .output(PutEmailIdentityDkimSigningAttributesResponseSchema),
  putV2EmailIdentitiesEmailIdentityFeedback: oc
    .route({
      method: 'PUT',
      path: '/v2/email/identities/{EmailIdentity}/feedback',
      description:
        "<p>Used to enable or disable feedback forwarding for an identity. This setting determines what happens when an identity is used to send an email that results in a bounce or complaint event.</p> <p>If the value is <code>true</code>, you receive email notifications when bounce or complaint events occur. These notifications are sent to the address that you specified in the <code>Return-Path</code> header of the original email.</p> <p>You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications (for example, by setting up an event destination), you receive an email notification when these events occur (even if this setting is disabled).</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)),
        EmailForwardingEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, you receive email notifications when bounce or complaint events occur. These notifications are sent to the address that you specified in the <code>Return-Path</code> header of the original email.</p> <p>You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications (for example, by setting up an event destination), you receive an email notification when these events occur (even if this setting is disabled).</p>",
            ),
          ),
        ),
      }),
    )
    .output(PutEmailIdentityFeedbackAttributesResponseSchema),
  putV2EmailIdentitiesEmailIdentityMailFrom: oc
    .route({
      method: 'PUT',
      path: '/v2/email/identities/{EmailIdentity}/mail-from',
      description:
        'Used to enable or disable the custom Mail-From domain configuration for an email identity.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)),
        MailFromDomain: v.optional(
          v.pipe(v.string(), v.description('The domain to use as a MAIL FROM domain.')),
        ),
        BehaviorOnMxFailure: v.optional(
          v.pipe(
            v.picklist(['USE_DEFAULT_VALUE', 'REJECT_MESSAGE']),
            v.description(
              "<p>The action to take if the required MX record can't be found when you send an email. When you set this value to <code>UseDefaultValue</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
            ),
          ),
        ),
      }),
    )
    .output(PutEmailIdentityMailFromAttributesResponseSchema),
  postV2EmailOutboundBulkEmails: oc
    .route({
      method: 'POST',
      path: '/v2/email/outbound-bulk-emails',
      description: 'Composes an email message to multiple destinations.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        FromEmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address to use as the "From" address for the email. The address that you specify has to be verified.',
            ),
          ),
        ),
        FromEmailAddressIdentityArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
            ),
          ),
        ),
        ReplyToAddresses: v.optional(
          v.pipe(
            v.array(EmailAddressSchema),
            v.description(
              'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
            ),
          ),
        ),
        FeedbackForwardingEmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The address that you want bounce and complaint notifications to be sent to.',
            ),
          ),
        ),
        FeedbackForwardingEmailAddressIdentityArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
            ),
          ),
        ),
        DefaultEmailTags: v.optional(
          v.pipe(v.array(MessageTagSchema), v.description('A list of message tags.')),
        ),
        DefaultContent: v.pipe(
          v.partial(
            v.object({
              Template: v.intersect([
                TemplateSchema,
                v.pipe(v.any(), v.description('The template to use for the bulk email message.')),
              ]),
            }),
          ),
          v.description(
            'An object that contains the body of the message. You can specify a template message.',
          ),
        ),
        BulkEmailEntries: v.pipe(
          v.array(BulkEmailEntrySchema),
          v.description('A list of <code>BulkEmailEntry</code> objects.'),
        ),
        ConfigurationSetName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
            ),
          ),
        ),
      }),
    )
    .output(SendBulkEmailResponseSchema),
  postV2EmailOutboundCustomVerificationEmails: oc
    .route({
      method: 'POST',
      path: '/v2/email/outbound-custom-verification-emails',
      description:
        '<p>Adds an email address to the list of identities for your Amazon SES account in the current Amazon Web Services Region and attempts to verify it. As a result of executing this operation, a customized verification email is sent to the specified address.</p> <p>To use this operation, you must first create a custom verification email template. For more information about creating and using custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom">Using custom verification email templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EmailAddress: v.pipe(v.string(), v.description('The email address to verify.')),
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
        ConfigurationSetName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
            ),
          ),
        ),
      }),
    )
    .output(SendCustomVerificationEmailResponseSchema),
  postV2EmailOutboundEmails: oc
    .route({
      method: 'POST',
      path: '/v2/email/outbound-emails',
      description:
        '<p>Sends an email message. You can use the Amazon SES API v2 to send the following types of messages:</p> <ul> <li> <p> <b>Simple</b> – A standard email message. When you create this type of message, you specify the sender, the recipient, and the message body, and Amazon SES assembles the message for you.</p> </li> <li> <p> <b>Raw</b> – A raw, MIME-formatted email message. When you send this type of email, you have to specify all of the message headers, as well as the message body. You can use this message type to send messages that contain attachments. The message that you specify has to be a valid MIME message.</p> </li> <li> <p> <b>Templated</b> – A message that contains personalization tags. When you send this type of email, Amazon SES API v2 automatically replaces the tags with values that you specify.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        FromEmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address to use as the "From" address for the email. The address that you specify has to be verified. ',
            ),
          ),
        ),
        FromEmailAddressIdentityArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>For Raw emails, the <code>FromEmailAddressIdentityArn</code> value overrides the X-SES-SOURCE-ARN and X-SES-FROM-ARN headers specified in raw email message content.</p>',
            ),
          ),
        ),
        Destination: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ToAddresses: v.intersect([
                  EmailAddressListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array that contains the email addresses of the "To" recipients for the email.',
                    ),
                  ),
                ]),
                CcAddresses: v.intersect([
                  EmailAddressListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array that contains the email addresses of the "CC" (carbon copy) recipients for the email.',
                    ),
                  ),
                ]),
                BccAddresses: v.intersect([
                  EmailAddressListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array that contains the email addresses of the "BCC" (blind carbon copy) recipients for the email.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>An object that describes the recipients for an email.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
            ),
          ),
        ),
        ReplyToAddresses: v.optional(
          v.pipe(
            v.array(EmailAddressSchema),
            v.description(
              'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
            ),
          ),
        ),
        FeedbackForwardingEmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The address that you want bounce and complaint notifications to be sent to.',
            ),
          ),
        ),
        FeedbackForwardingEmailAddressIdentityArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
            ),
          ),
        ),
        Content: v.pipe(
          v.partial(
            v.object({
              Simple: v.intersect([
                MessageSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The simple email message. The message consists of a subject and a message body.',
                  ),
                ),
              ]),
              Raw: v.intersect([
                RawMessageSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
                  ),
                ),
              ]),
              Template: v.intersect([
                TemplateSchema,
                v.pipe(v.any(), v.description('The template to use for the email message.')),
              ]),
            }),
          ),
          v.description(
            'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
          ),
        ),
        EmailTags: v.optional(
          v.pipe(v.array(MessageTagSchema), v.description('A list of message tags.')),
        ),
        ConfigurationSetName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
            ),
          ),
        ),
        ListManagementOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ContactListName: v.intersect([
                  ContactListNameSchema,
                  v.pipe(v.any(), v.description('The name of the contact list.')),
                ]),
                TopicName: v.intersect([
                  TopicNameSchema,
                  v.pipe(v.any(), v.description('The name of the topic.')),
                ]),
              }),
            ),
            v.description(
              'An object used to specify a list or topic to which an email belongs, which will be used when a contact chooses to unsubscribe.',
            ),
          ),
        ),
      }),
    )
    .output(SendEmailResponseSchema),
  postV2EmailTags: oc
    .route({
      method: 'POST',
      path: '/v2/email/tags',
      description:
        '<p>Add one or more tags (keys and values) to a specified resource. A <i>tag</i> is a label that you optionally define and associate with a resource. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria. A resource can have as many as 50 tags.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for more specific tag values. A tag value acts as a descriptor within a tag key.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.string(),
          v.description(
            'The Amazon Resource Name (ARN) of the resource that you want to add one or more tags to.',
          ),
        ),
        Tags: v.pipe(
          v.array(TagSchema),
          v.description(
            'A list of the tags that you want to add to the resource. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
          ),
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postV2EmailTemplatesTemplateNameRender: oc
    .route({
      method: 'POST',
      path: '/v2/email/templates/{TemplateName}/render',
      description:
        '<p>Creates a preview of the MIME content of an email when provided with a template and a set of replacement data.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
        TemplateData: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(262144)),
          v.description(
            'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
          ),
        ),
      }),
    )
    .output(TestRenderEmailTemplateResponseSchema),
  deleteV2EmailTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/v2/email/tags#ResourceArn&TagKeys',
      description: 'Remove one or more tags (keys and values) from a specified resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.string(),
        TagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}

import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BlacklistItemNameSchema,
  CloudWatchDestinationSchema,
  CreateConfigurationSetEventDestinationResponseSchema,
  CreateConfigurationSetResponseSchema,
  CreateDedicatedIpPoolResponseSchema,
  CreateDeliverabilityTestReportResponseSchema,
  CreateEmailIdentityResponseSchema,
  CustomRedirectDomainSchema,
  DeleteConfigurationSetEventDestinationResponseSchema,
  DeleteConfigurationSetResponseSchema,
  DeleteDedicatedIpPoolResponseSchema,
  DeleteEmailIdentityResponseSchema,
  DomainDeliverabilityTrackingOptionSchema,
  EmailAddressListSchema,
  EmailAddressSchema,
  EnabledSchema,
  EventTypesSchema,
  GetAccountResponseSchema,
  GetBlacklistReportsResponseSchema,
  GetConfigurationSetEventDestinationsResponseSchema,
  GetConfigurationSetResponseSchema,
  GetDedicatedIpResponseSchema,
  GetDedicatedIpsResponseSchema,
  GetDeliverabilityDashboardOptionsResponseSchema,
  GetDeliverabilityTestReportResponseSchema,
  GetDomainDeliverabilityCampaignResponseSchema,
  GetDomainStatisticsReportResponseSchema,
  GetEmailIdentityResponseSchema,
  KinesisFirehoseDestinationSchema,
  LastFreshStartSchema,
  ListConfigurationSetsResponseSchema,
  ListDedicatedIpPoolsResponseSchema,
  ListDeliverabilityTestReportsResponseSchema,
  ListDomainDeliverabilityCampaignsResponseSchema,
  ListEmailIdentitiesResponseSchema,
  ListTagsForResourceResponseSchema,
  MessageSchema,
  MessageTagSchema,
  PinpointDestinationSchema,
  PoolNameSchema,
  PutAccountDedicatedIpWarmupAttributesResponseSchema,
  PutAccountSendingAttributesResponseSchema,
  PutConfigurationSetDeliveryOptionsResponseSchema,
  PutConfigurationSetReputationOptionsResponseSchema,
  PutConfigurationSetSendingOptionsResponseSchema,
  PutConfigurationSetTrackingOptionsResponseSchema,
  PutDedicatedIpInPoolResponseSchema,
  PutDedicatedIpWarmupAttributesResponseSchema,
  PutDeliverabilityDashboardOptionResponseSchema,
  PutEmailIdentityDkimAttributesResponseSchema,
  PutEmailIdentityFeedbackAttributesResponseSchema,
  PutEmailIdentityMailFromAttributesResponseSchema,
  RawMessageSchema,
  SendEmailResponseSchema,
  SnsDestinationSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  TemplateSchema,
  TlsPolicySchema,
  UntagResourceResponseSchema,
  UpdateConfigurationSetEventDestinationResponseSchema,
} from '../components'

export const getV1EmailConfigurationSets = os
  .route({
    method: 'GET',
    path: '/v1/email/configuration-sets',
    description:
      '<p>List all of the configuration sets associated with your Amazon Pinpoint account in the current region.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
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
  .output(ListConfigurationSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EmailConfigurationSets = os
  .route({
    method: 'POST',
    path: '/v1/email/configuration-sets',
    description:
      'Create a configuration set. <i>Configuration sets</i> are groups of rules that you can apply to the emails you send using Amazon Pinpoint. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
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
                  v.description(
                    'The domain that you want to use for tracking open and click events.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            "<p>An object that defines the tracking options for a configuration set. When you use Amazon Pinpoint to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by AWS. You can optionally configure Amazon Pinpoint to use a domain that you operate for these images and links.</p>",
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
                    'The name of the dedicated IP pool that you want to associate with the configuration set.',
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
            'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current AWS Region. ',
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
            'Used to enable or disable email sending for messages that use this configuration set in the current AWS Region.',
          ),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.array(TagSchema),
          v.description(
            'An array of objects that define the tags (keys and values) that you want to associate with the configuration set.',
          ),
        ),
      ),
    }),
  )
  .output(CreateConfigurationSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmailConfigurationSetsConfigurationSetNameEventDestinations = os
  .route({
    method: 'GET',
    path: '/v1/email/configuration-sets/{ConfigurationSetName}/event-destinations',
    description:
      '<p>Retrieve a list of event destinations that are associated with a configuration set.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
    }),
  )
  .output(GetConfigurationSetEventDestinationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EmailConfigurationSetsConfigurationSetNameEventDestinations = os
  .route({
    method: 'POST',
    path: '/v1/email/configuration-sets/{ConfigurationSetName}/event-destinations',
    description:
      '<p>Create an event destination. In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p> <p>A single configuration set can include more than one event destination.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
      EventDestinationName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of an event destination.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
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
                  'An array that specifies which events Amazon Pinpoint should send to the destinations in this <code>EventDestinationDefinition</code>.',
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
                  'An object that defines a Amazon Pinpoint destination for email events. You can use Amazon Pinpoint events to create attributes in Amazon Pinpoint projects. You can use these attributes to create segments for your campaigns.',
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
  .output(CreateConfigurationSetEventDestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmailDedicatedIpPools = os
  .route({
    method: 'GET',
    path: '/v1/email/dedicated-ip-pools',
    description:
      'List all of the dedicated IP pools that exist in your Amazon Pinpoint account in the current AWS Region.',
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
  .output(ListDedicatedIpPoolsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EmailDedicatedIpPools = os
  .route({
    method: 'POST',
    path: '/v1/email/dedicated-ip-pools',
    description:
      'Create a new pool of dedicated IP addresses. A pool can include one or more dedicated IP addresses that are associated with your Amazon Pinpoint account. You can associate a pool with a configuration set. When you send an email that uses that configuration set, Amazon Pinpoint sends it using only the IP addresses in the associated pool.',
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
    }),
  )
  .output(CreateDedicatedIpPoolResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EmailDeliverabilityDashboardTest = os
  .route({
    method: 'POST',
    path: '/v1/email/deliverability-dashboard/test',
    description:
      'Create a new predictive inbox placement test. Predictive inbox placement tests can help you predict how your messages will be handled by various email providers around the world. When you perform a predictive inbox placement test, you provide a sample message that contains the content that you plan to send to your customers. Amazon Pinpoint then sends that message to special email addresses spread across several major email providers. After about 24 hours, the test is complete, and you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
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
                  '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that Amazon Pinpoint supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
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
  .output(CreateDeliverabilityTestReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmailIdentities = os
  .route({
    method: 'GET',
    path: '/v1/email/identities',
    description:
      "Returns a list of all of the email identities that are associated with your Amazon Pinpoint account. An identity can be either an email address or a domain. This operation returns identities that are verified as well as those that aren't.",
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
  .output(ListEmailIdentitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EmailIdentities = os
  .route({
    method: 'POST',
    path: '/v1/email/identities',
    description:
      "<p>Verifies an email identity for use with Amazon Pinpoint. In Amazon Pinpoint, an identity is an email address or domain that you use when you send email. Before you can use an identity to send email with Amazon Pinpoint, you first have to verify it. By verifying an address, you demonstrate that you're the owner of the address, and that you've given Amazon Pinpoint permission to send email from the address.</p> <p>When you verify an email address, Amazon Pinpoint sends an email to the address. Your email address is verified as soon as you follow the link in the verification email. </p> <p>When you verify a domain, this operation provides a set of DKIM tokens, which you can convert into CNAME tokens. You add these CNAME tokens to the DNS configuration for your domain. Your domain is verified when Amazon Pinpoint detects these records in the DNS configuration for your domain. It usually takes around 72 hours to complete the domain verification process.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      EmailIdentity: v.pipe(
        v.string(),
        v.description('The email address or domain that you want to verify.'),
      ),
      Tags: v.optional(
        v.pipe(
          v.array(TagSchema),
          v.description(
            'An array of objects that define the tags (keys and values) that you want to associate with the email identity.',
          ),
        ),
      ),
    }),
  )
  .output(CreateEmailIdentityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmailConfigurationSetsConfigurationSetName = os
  .route({
    method: 'GET',
    path: '/v1/email/configuration-sets/{ConfigurationSetName}',
    description:
      "<p>Get information about an existing configuration set, including the dedicated IP pool that it's associated with, whether or not it's enabled for sending email, and more.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
    }),
  )
  .output(GetConfigurationSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1EmailConfigurationSetsConfigurationSetName = os
  .route({
    method: 'DELETE',
    path: '/v1/email/configuration-sets/{ConfigurationSetName}',
    description:
      '<p>Delete an existing configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
    }),
  )
  .output(DeleteConfigurationSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName =
  os
    .route({
      method: 'PUT',
      path: '/v1/email/configuration-sets/{ConfigurationSetName}/event-destinations/{EventDestinationName}',
      description:
        '<p>Update the configuration of an event destination for a configuration set.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
        EventDestinationName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of an event destination.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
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
                    'An array that specifies which events Amazon Pinpoint should send to the destinations in this <code>EventDestinationDefinition</code>.',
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
                    'An object that defines a Amazon Pinpoint destination for email events. You can use Amazon Pinpoint events to create attributes in Amazon Pinpoint projects. You can use these attributes to create segments for your campaigns.',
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
    .output(UpdateConfigurationSetEventDestinationResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName =
  os
    .route({
      method: 'DELETE',
      path: '/v1/email/configuration-sets/{ConfigurationSetName}/event-destinations/{EventDestinationName}',
      description:
        '<p>Delete an event destination.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
        EventDestinationName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of an event destination.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
          ),
        ),
      }),
    )
    .output(DeleteConfigurationSetEventDestinationResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1EmailDedicatedIpPoolsPoolName = os
  .route({
    method: 'DELETE',
    path: '/v1/email/dedicated-ip-pools/{PoolName}',
    description: 'Delete a dedicated IP pool.',
    successDescription: 'Success',
  })
  .input(
    v.object({ PoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')) }),
  )
  .output(DeleteDedicatedIpPoolResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmailIdentitiesEmailIdentity = os
  .route({
    method: 'GET',
    path: '/v1/email/identities/{EmailIdentity}',
    description:
      "Provides information about a specific identity associated with your Amazon Pinpoint account, including the identity's verification status, its DKIM authentication status, and its custom Mail-From settings.",
    successDescription: 'Success',
  })
  .input(v.object({ EmailIdentity: v.string() }))
  .output(GetEmailIdentityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1EmailIdentitiesEmailIdentity = os
  .route({
    method: 'DELETE',
    path: '/v1/email/identities/{EmailIdentity}',
    description:
      'Deletes an email identity that you previously verified for use with Amazon Pinpoint. An identity can be either an email address or a domain name.',
    successDescription: 'Success',
  })
  .input(v.object({ EmailIdentity: v.string() }))
  .output(DeleteEmailIdentityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmailAccount = os
  .route({
    method: 'GET',
    path: '/v1/email/account',
    description:
      'Obtain information about the email-sending status and capabilities of your Amazon Pinpoint account in the current AWS Region.',
    successDescription: 'Success',
  })
  .output(GetAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmailDeliverabilityDashboardBlacklistReportBlacklistItemNames = os
  .route({
    method: 'GET',
    path: '/v1/email/deliverability-dashboard/blacklist-report#BlacklistItemNames',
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
  .output(GetBlacklistReportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmailDedicatedIpsIP = os
  .route({
    method: 'GET',
    path: '/v1/email/dedicated-ips/{IP}',
    description:
      "Get information about a dedicated IP address, including the name of the dedicated IP pool that it's associated with, as well information about the automatic warm-up process for the address.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      IP: v.pipe(
        v.string(),
        v.description(
          'A dedicated IP address that is associated with your Amazon Pinpoint account.',
        ),
      ),
    }),
  )
  .output(GetDedicatedIpResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmailDedicatedIps = os
  .route({
    method: 'GET',
    path: '/v1/email/dedicated-ips',
    description:
      'List the dedicated IP addresses that are associated with your Amazon Pinpoint account.',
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
  .output(GetDedicatedIpsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmailDeliverabilityDashboard = os
  .route({
    method: 'GET',
    path: '/v1/email/deliverability-dashboard',
    description:
      '<p>Retrieve information about the status of the Deliverability dashboard for your Amazon Pinpoint account. When the Deliverability dashboard is enabled, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon Pinpoint. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon Pinpoint. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
    successDescription: 'Success',
  })
  .output(GetDeliverabilityDashboardOptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EmailDeliverabilityDashboard = os
  .route({
    method: 'PUT',
    path: '/v1/email/deliverability-dashboard',
    description:
      '<p>Enable or disable the Deliverability dashboard for your Amazon Pinpoint account. When you enable the Deliverability dashboard, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon Pinpoint. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon Pinpoint. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DashboardEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether to enable the Deliverability dashboard for your Amazon Pinpoint account. To enable the dashboard, set this value to <code>true</code>.',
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
  .output(PutDeliverabilityDashboardOptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmailDeliverabilityDashboardTestReportsReportId = os
  .route({
    method: 'GET',
    path: '/v1/email/deliverability-dashboard/test-reports/{ReportId}',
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
  .output(GetDeliverabilityTestReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmailDeliverabilityDashboardCampaignsCampaignId = os
  .route({
    method: 'GET',
    path: '/v1/email/deliverability-dashboard/campaigns/{CampaignId}',
    description:
      'Retrieve all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
    successDescription: 'Success',
  })
  .input(v.object({ CampaignId: v.string() }))
  .output(GetDomainDeliverabilityCampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmailDeliverabilityDashboardStatisticsReportDomainStartDateEndDate = os
  .route({
    method: 'GET',
    path: '/v1/email/deliverability-dashboard/statistics-report/{Domain}#StartDate&EndDate',
    description:
      'Retrieve inbox placement and engagement rates for the domains that you use to send email.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Domain: v.string(),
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
  .output(GetDomainStatisticsReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmailDeliverabilityDashboardTestReports = os
  .route({
    method: 'GET',
    path: '/v1/email/deliverability-dashboard/test-reports',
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
  .output(ListDeliverabilityTestReportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDate = os
  .route({
    method: 'GET',
    path: '/v1/email/deliverability-dashboard/domains/{SubscribedDomain}/campaigns#StartDate&EndDate',
    description:
      'Retrieve deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard (<code>PutDeliverabilityDashboardOption</code> operation) for the domain.',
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
  .output(ListDomainDeliverabilityCampaignsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmailTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/v1/email/tags#ResourceArn',
    description:
      'Retrieve a list of the tags (keys and values) that are associated with a specified resource. A <i>tag</i> is a label that you optionally define and associate with a resource in Amazon Pinpoint. Each tag consists of a required <i>tag key</i> and an optional associated <i>tag value</i>. A tag key is a general label that acts as a category for more specific tag values. A tag value acts as a descriptor within a tag key.',
    successDescription: 'Success',
  })
  .input(v.object({ ResourceArn: v.string() }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EmailAccountDedicatedIpsWarmup = os
  .route({
    method: 'PUT',
    path: '/v1/email/account/dedicated-ips/warmup',
    description: 'Enable or disable the automatic warm-up feature for dedicated IP addresses.',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        AutoWarmupEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon Pinpoint account in the current AWS Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
          ),
        ),
      }),
    ),
  )
  .output(PutAccountDedicatedIpWarmupAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EmailAccountSending = os
  .route({
    method: 'PUT',
    path: '/v1/email/account/sending',
    description: 'Enable or disable the ability of your account to send email.',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        SendingEnabled: v.pipe(
          v.boolean(),
          v.description(
            "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If AWS paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
          ),
        ),
      }),
    ),
  )
  .output(PutAccountSendingAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EmailConfigurationSetsConfigurationSetNameDeliveryOptions = os
  .route({
    method: 'PUT',
    path: '/v1/email/configuration-sets/{ConfigurationSetName}/delivery-options',
    description:
      'Associate a configuration set with a dedicated IP pool. You can use dedicated IP pools to create groups of dedicated IP addresses for sending specific types of email.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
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
            'The name of the dedicated IP pool that you want to associate with the configuration set.',
          ),
        ),
      ),
    }),
  )
  .output(PutConfigurationSetDeliveryOptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EmailConfigurationSetsConfigurationSetNameReputationOptions = os
  .route({
    method: 'PUT',
    path: '/v1/email/configuration-sets/{ConfigurationSetName}/reputation-options',
    description:
      'Enable or disable collection of reputation metrics for emails that you send using a particular configuration set in a specific AWS Region.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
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
  .output(PutConfigurationSetReputationOptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EmailConfigurationSetsConfigurationSetNameSending = os
  .route({
    method: 'PUT',
    path: '/v1/email/configuration-sets/{ConfigurationSetName}/sending',
    description:
      'Enable or disable email sending for messages that use a particular configuration set in a specific AWS Region.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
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
  .output(PutConfigurationSetSendingOptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EmailConfigurationSetsConfigurationSetNameTrackingOptions = os
  .route({
    method: 'PUT',
    path: '/v1/email/configuration-sets/{ConfigurationSetName}/tracking-options',
    description:
      'Specify a custom domain to use for open and click tracking elements in email that you send using Amazon Pinpoint.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
      CustomRedirectDomain: v.optional(
        v.pipe(
          v.string(),
          v.description('The domain that you want to use for tracking open and click events.'),
        ),
      ),
    }),
  )
  .output(PutConfigurationSetTrackingOptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EmailDedicatedIpsIPPool = os
  .route({
    method: 'PUT',
    path: '/v1/email/dedicated-ips/{IP}/pool',
    description:
      '<p>Move a dedicated IP address to an existing dedicated IP pool.</p> <note> <p>The dedicated IP address that you specify must already exist, and must be associated with your Amazon Pinpoint account. </p> <p>The dedicated IP pool you specify must already exist. You can create a new pool by using the <code>CreateDedicatedIpPool</code> operation.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      IP: v.pipe(
        v.string(),
        v.description(
          'A dedicated IP address that is associated with your Amazon Pinpoint account.',
        ),
      ),
      DestinationPoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')),
    }),
  )
  .output(PutDedicatedIpInPoolResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EmailDedicatedIpsIPWarmup = os
  .route({
    method: 'PUT',
    path: '/v1/email/dedicated-ips/{IP}/warmup',
    description: '<p/>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      IP: v.pipe(
        v.string(),
        v.description(
          'A dedicated IP address that is associated with your Amazon Pinpoint account.',
        ),
      ),
      WarmupPercentage: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The warm-up percentage that you want to associate with the dedicated IP address.',
        ),
      ),
    }),
  )
  .output(PutDedicatedIpWarmupAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EmailIdentitiesEmailIdentityDkim = os
  .route({
    method: 'PUT',
    path: '/v1/email/identities/{EmailIdentity}/dkim',
    description: 'Used to enable or disable DKIM authentication for an email identity.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      EmailIdentity: v.string(),
      SigningEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that Amazon Pinpoint sends from the identity are DKIM-signed. When you set this value to <code>false</code>, then the messages that Amazon Pinpoint sends from the identity aren't DKIM-signed.</p>",
          ),
        ),
      ),
    }),
  )
  .output(PutEmailIdentityDkimAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EmailIdentitiesEmailIdentityFeedback = os
  .route({
    method: 'PUT',
    path: '/v1/email/identities/{EmailIdentity}/feedback',
    description:
      "<p>Used to enable or disable feedback forwarding for an identity. This setting determines what happens when an identity is used to send an email that results in a bounce or complaint event.</p> <p>When you enable feedback forwarding, Amazon Pinpoint sends you email notifications when bounce or complaint events occur. Amazon Pinpoint sends this notification to the address that you specified in the Return-Path header of the original email.</p> <p>When you disable feedback forwarding, Amazon Pinpoint sends notifications through other mechanisms, such as by notifying an Amazon SNS topic. You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications, Amazon Pinpoint sends an email notification when these events occur (even if this setting is disabled).</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      EmailIdentity: v.string(),
      EmailForwardingEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, Amazon Pinpoint sends you email notifications when bounce or complaint events occur. Amazon Pinpoint sends this notification to the address that you specified in the Return-Path header of the original email.</p> <p>When you set this value to <code>false</code>, Amazon Pinpoint sends notifications through other mechanisms, such as by notifying an Amazon SNS topic or another event destination. You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications, Amazon Pinpoint sends an email notification when these events occur (even if this setting is disabled).</p>",
          ),
        ),
      ),
    }),
  )
  .output(PutEmailIdentityFeedbackAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EmailIdentitiesEmailIdentityMailFrom = os
  .route({
    method: 'PUT',
    path: '/v1/email/identities/{EmailIdentity}/mail-from',
    description:
      'Used to enable or disable the custom Mail-From domain configuration for an email identity.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      EmailIdentity: v.string(),
      MailFromDomain: v.optional(
        v.pipe(v.string(), v.description('The domain that you want to use as a MAIL FROM domain.')),
      ),
      BehaviorOnMxFailure: v.optional(
        v.pipe(
          v.picklist(['USE_DEFAULT_VALUE', 'REJECT_MESSAGE']),
          v.description(
            "<p>The action that you want Amazon Pinpoint to take if it can't read the required MX record for a custom MAIL FROM domain. When you set this value to <code>UseDefaultValue</code>, Amazon Pinpoint uses <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, Amazon Pinpoint returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
          ),
        ),
      ),
    }),
  )
  .output(PutEmailIdentityMailFromAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EmailOutboundEmails = os
  .route({
    method: 'POST',
    path: '/v1/email/outbound-emails',
    description:
      '<p>Sends an email message. You can use the Amazon Pinpoint Email API to send two types of messages:</p> <ul> <li> <p> <b>Simple</b> – A standard email message. When you create this type of message, you specify the sender, the recipient, and the message body, and Amazon Pinpoint assembles the message for you.</p> </li> <li> <p> <b>Raw</b> – A raw, MIME-formatted email message. When you send this type of email, you have to specify all of the message headers, as well as the message body. You can use this message type to send messages that contain attachments. The message that you specify has to be a valid MIME message.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      FromEmailAddress: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The email address that you want to use as the "From" address for the email. The address that you specify has to be verified. ',
          ),
        ),
      ),
      Destination: v.pipe(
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
        v.description('An object that describes the recipients for an email.'),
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
            'The address that Amazon Pinpoint should send bounce and complaint notifications to.',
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
                  '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that Amazon Pinpoint supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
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
            '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
      ),
    }),
  )
  .output(SendEmailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EmailTags = os
  .route({
    method: 'POST',
    path: '/v1/email/tags',
    description:
      '<p>Add one or more tags (keys and values) to a specified resource. A <i>tag</i> is a label that you optionally define and associate with a resource in Amazon Pinpoint. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria. A resource can have as many as 50 tags.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for more specific tag values. A tag value acts as a descriptor within a tag key.</p>',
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
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1EmailTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/v1/email/tags#ResourceArn&TagKeys',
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
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

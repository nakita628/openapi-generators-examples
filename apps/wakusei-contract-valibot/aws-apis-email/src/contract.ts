import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AddressListSchema,
  AddressSchema,
  ArrivalDateSchema,
  BodySchema,
  BouncedRecipientInfoSchema,
  BulkEmailDestinationSchema,
  CloudWatchDestinationSchema,
  ConfigurationSetAttributeSchema,
  ConfigurationSetNameSchema,
  ContentSchema,
  CustomRedirectDomainSchema,
  EnabledSchema,
  EventDestinationNameSchema,
  EventTypesSchema,
  ExtensionFieldListSchema,
  HtmlPartSchema,
  IdentitySchema,
  KinesisFirehoseDestinationSchema,
  MessageTagSchema,
  PolicyNameSchema,
  RawMessageDataSchema,
  ReceiptActionsListSchema,
  ReceiptFilterNameSchema,
  ReceiptIpFilterSchema,
  ReceiptRuleNameSchema,
  RecipientsListSchema,
  ReportingMtaSchema,
  SNSDestinationSchema,
  SubjectPartSchema,
  TemplateNameSchema,
  TextPartSchema,
  TlsPolicySchema,
} from './components'

export const contract = {
  getActionCloneReceiptRuleSet: oc
    .route({
      method: 'GET',
      path: '/#Action=CloneReceiptRuleSet',
      description:
        '<p>Creates a receipt rule set by cloning an existing one. All receipt rules and configurations are copied to the new receipt rule set and are completely independent of the source rule set.</p> <p>For information about setting up rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        RuleSetName: v.string(),
        OriginalRuleSetName: v.string(),
        Action: v.literal('CloneReceiptRuleSet'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionCloneReceiptRuleSet: oc
    .route({
      method: 'POST',
      path: '/#Action=CloneReceiptRuleSet',
      description:
        '<p>Creates a receipt rule set by cloning an existing one. All receipt rules and configurations are copied to the new receipt rule set and are completely independent of the source rule set.</p> <p>For information about setting up rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CloneReceiptRuleSet'), Version: v.literal('2010-12-01') }),
    ),
  getActionCreateConfigurationSet: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateConfigurationSet',
      description:
        '<p>Creates a configuration set.</p> <p>Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSet: v.pipe(
          v.object({
            Name: v.intersect([
              ConfigurationSetNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The name of the configuration set. The name must meet the following requirements:</p> <ul> <li> <p>Contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain 64 characters or fewer.</p> </li> </ul>',
                ),
              ),
            ]),
          }),
          v.description(
            '<p>The name of the configuration set.</p> <p>Configuration sets let you create groups of rules that you can apply to the emails you send using Amazon SES. For more information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/using-configuration-sets.html">Using Amazon SES Configuration Sets</a> in the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
        Action: v.literal('CreateConfigurationSet'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionCreateConfigurationSet: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateConfigurationSet',
      description:
        '<p>Creates a configuration set.</p> <p>Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CreateConfigurationSet'), Version: v.literal('2010-12-01') }),
    ),
  getActionCreateConfigurationSetEventDestination: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateConfigurationSetEventDestination',
      description:
        '<p>Creates a configuration set event destination.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>An event destination is the AWS service to which Amazon SES publishes the email sending events associated with a configuration set. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.string(),
        EventDestination: v.pipe(
          v.object({
            Name: v.intersect([
              EventDestinationNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The name of the event destination. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
                ),
              ),
            ]),
            Enabled: v.optional(
              v.intersect([
                EnabledSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Sets whether Amazon SES publishes events to this destination when you send an email with the associated configuration set. Set to <code>true</code> to enable publishing to this destination; set to <code>false</code> to prevent publishing to this destination. The default value is <code>false</code>.',
                  ),
                ),
              ]),
            ),
            MatchingEventTypes: v.intersect([
              EventTypesSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The type of email sending events to publish to the event destination.',
                ),
              ),
            ]),
            KinesisFirehoseDestination: v.optional(
              v.intersect([
                KinesisFirehoseDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.',
                  ),
                ),
              ]),
            ),
            CloudWatchDestination: v.optional(
              v.intersect([
                CloudWatchDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that contains the names, default values, and sources of the dimensions associated with an Amazon CloudWatch event destination.',
                  ),
                ),
              ]),
            ),
            SNSDestination: v.optional(
              v.intersect([
                SNSDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.',
                  ),
                ),
              ]),
            ),
          }),
          v.description(
            '<p>Contains information about the event destination that the specified email sending events will be published to.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
        Action: v.literal('CreateConfigurationSetEventDestination'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionCreateConfigurationSetEventDestination: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateConfigurationSetEventDestination',
      description:
        '<p>Creates a configuration set event destination.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>An event destination is the AWS service to which Amazon SES publishes the email sending events associated with a configuration set. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('CreateConfigurationSetEventDestination'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionCreateConfigurationSetTrackingOptions: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateConfigurationSetTrackingOptions',
      description:
        '<p>Creates an association between a configuration set and a custom domain for open and click event tracking. </p> <p>By default, images and links used for tracking open and click events are hosted on domains operated by Amazon SES. You can configure a subdomain of your own to handle these events. For information about using custom domains, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Amazon SES Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.string(),
        TrackingOptions: v.pipe(
          v.partial(
            v.object({
              CustomRedirectDomain: v.intersect([
                CustomRedirectDomainSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The custom subdomain that will be used to redirect email recipients to the Amazon SES event tracking domain.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>A domain that is used to redirect email recipients to an Amazon SES-operated domain. This domain captures open and click events generated by Amazon SES emails.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Configuring Custom Domains to Handle Open and Click Tracking</a> in the <i>Amazon SES Developer Guide</i>.</p>',
          ),
        ),
        Action: v.literal('CreateConfigurationSetTrackingOptions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionCreateConfigurationSetTrackingOptions: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateConfigurationSetTrackingOptions',
      description:
        '<p>Creates an association between a configuration set and a custom domain for open and click event tracking. </p> <p>By default, images and links used for tracking open and click events are hosted on domains operated by Amazon SES. You can configure a subdomain of your own to handle these events. For information about using custom domains, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Amazon SES Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('CreateConfigurationSetTrackingOptions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionCreateCustomVerificationEmailTemplate: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateCustomVerificationEmailTemplate',
      description:
        '<p>Creates a new custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateName: v.string(),
        FromEmailAddress: v.string(),
        TemplateSubject: v.string(),
        TemplateContent: v.string(),
        SuccessRedirectionURL: v.string(),
        FailureRedirectionURL: v.string(),
        Action: v.literal('CreateCustomVerificationEmailTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionCreateCustomVerificationEmailTemplate: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateCustomVerificationEmailTemplate',
      description:
        '<p>Creates a new custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('CreateCustomVerificationEmailTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionCreateReceiptFilter: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateReceiptFilter',
      description:
        '<p>Creates a new IP address filter.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Filter: v.pipe(
          v.object({
            Name: v.intersect([
              ReceiptFilterNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The name of the IP address filter. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
                ),
              ),
            ]),
            IpFilter: v.intersect([
              ReceiptIpFilterSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A structure that provides the IP addresses to block or allow, and whether to block or allow incoming mail from them.',
                ),
              ),
            ]),
          }),
          v.description(
            '<p>A receipt IP address filter enables you to specify whether to accept or reject mail originating from an IP address or range of IP addresses.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
        Action: v.literal('CreateReceiptFilter'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionCreateReceiptFilter: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateReceiptFilter',
      description:
        '<p>Creates a new IP address filter.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CreateReceiptFilter'), Version: v.literal('2010-12-01') }),
    ),
  getActionCreateReceiptRule: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateReceiptRule',
      description:
        '<p>Creates a receipt rule.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        RuleSetName: v.string(),
        After: v.optional(v.string()),
        Rule: v.pipe(
          v.object({
            Name: v.intersect([
              ReceiptRuleNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The name of the receipt rule. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
                ),
              ),
            ]),
            Enabled: v.optional(
              v.intersect([
                EnabledSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'If <code>true</code>, the receipt rule is active. The default value is <code>false</code>.',
                  ),
                ),
              ]),
            ),
            TlsPolicy: v.optional(
              v.intersect([
                TlsPolicySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies whether Amazon SES should require that incoming email is delivered over a connection encrypted with Transport Layer Security (TLS). If this parameter is set to <code>Require</code>, Amazon SES will bounce emails that are not received over TLS. The default is <code>Optional</code>.',
                  ),
                ),
              ]),
            ),
            Recipients: v.optional(
              v.intersect([
                RecipientsListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The recipient domains and email addresses that the receipt rule applies to. If this field is not specified, this rule will match all recipients under all verified domains.',
                  ),
                ),
              ]),
            ),
            Actions: v.optional(
              v.intersect([
                ReceiptActionsListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An ordered list of actions to perform on messages that match at least one of the recipient email addresses or domains specified in the receipt rule.',
                  ),
                ),
              ]),
            ),
            ScanEnabled: v.optional(
              v.intersect([
                EnabledSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'If <code>true</code>, then messages that this receipt rule applies to are scanned for spam and viruses. The default value is <code>false</code>.',
                  ),
                ),
              ]),
            ),
          }),
          v.description(
            '<p>Receipt rules enable you to specify which actions Amazon SES should take when it receives mail on behalf of one or more email addresses or domains that you own.</p> <p>Each receipt rule defines a set of email addresses or domains that it applies to. If the email addresses or domains match at least one recipient address of the message, Amazon SES executes all of the receipt rule\'s actions on the message.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
        Action: v.literal('CreateReceiptRule'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionCreateReceiptRule: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateReceiptRule',
      description:
        '<p>Creates a receipt rule.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('CreateReceiptRule'), Version: v.literal('2010-12-01') })),
  getActionCreateReceiptRuleSet: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateReceiptRuleSet',
      description:
        '<p>Creates an empty receipt rule set.</p> <p>For information about setting up receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        RuleSetName: v.string(),
        Action: v.literal('CreateReceiptRuleSet'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionCreateReceiptRuleSet: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateReceiptRuleSet',
      description:
        '<p>Creates an empty receipt rule set.</p> <p>For information about setting up receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CreateReceiptRuleSet'), Version: v.literal('2010-12-01') }),
    ),
  getActionCreateTemplate: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateTemplate',
      description:
        '<p>Creates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Template: v.pipe(
          v.object({
            TemplateName: v.intersect([
              TemplateNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
                ),
              ),
            ]),
            SubjectPart: v.optional(
              v.intersect([
                SubjectPartSchema,
                v.pipe(v.any(), v.description('The subject line of the email.')),
              ]),
            ),
            TextPart: v.optional(
              v.intersect([
                TextPartSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The email body that will be visible to recipients whose email clients do not display HTML.',
                  ),
                ),
              ]),
            ),
            HtmlPart: v.optional(
              v.intersect([
                HtmlPartSchema,
                v.pipe(v.any(), v.description('The HTML body of the email.')),
              ]),
            ),
          }),
          v.description(
            'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
          ),
        ),
        Action: v.literal('CreateTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionCreateTemplate: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateTemplate',
      description:
        '<p>Creates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('CreateTemplate'), Version: v.literal('2010-12-01') })),
  getActionDeleteConfigurationSet: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteConfigurationSet',
      description:
        '<p>Deletes a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.string(),
        Action: v.literal('DeleteConfigurationSet'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDeleteConfigurationSet: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteConfigurationSet',
      description:
        '<p>Deletes a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DeleteConfigurationSet'), Version: v.literal('2010-12-01') }),
    ),
  getActionDeleteConfigurationSetEventDestination: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteConfigurationSetEventDestination',
      description:
        '<p>Deletes a configuration set event destination. Configuration set event destinations are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.string(),
        EventDestinationName: v.string(),
        Action: v.literal('DeleteConfigurationSetEventDestination'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDeleteConfigurationSetEventDestination: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteConfigurationSetEventDestination',
      description:
        '<p>Deletes a configuration set event destination. Configuration set event destinations are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DeleteConfigurationSetEventDestination'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionDeleteConfigurationSetTrackingOptions: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteConfigurationSetTrackingOptions',
      description:
        '<p>Deletes an association between a configuration set and a custom domain for open and click event tracking.</p> <p>By default, images and links used for tracking open and click events are hosted on domains operated by Amazon SES. You can configure a subdomain of your own to handle these events. For information about using custom domains, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Amazon SES Developer Guide</a>.</p> <note> <p>Deleting this kind of association will result in emails sent using the specified configuration set to capture open and click events using the standard, Amazon SES-operated domains.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.string(),
        Action: v.literal('DeleteConfigurationSetTrackingOptions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDeleteConfigurationSetTrackingOptions: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteConfigurationSetTrackingOptions',
      description:
        '<p>Deletes an association between a configuration set and a custom domain for open and click event tracking.</p> <p>By default, images and links used for tracking open and click events are hosted on domains operated by Amazon SES. You can configure a subdomain of your own to handle these events. For information about using custom domains, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Amazon SES Developer Guide</a>.</p> <note> <p>Deleting this kind of association will result in emails sent using the specified configuration set to capture open and click events using the standard, Amazon SES-operated domains.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DeleteConfigurationSetTrackingOptions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionDeleteCustomVerificationEmailTemplate: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteCustomVerificationEmailTemplate',
      description:
        '<p>Deletes an existing custom verification email template. </p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateName: v.string(),
        Action: v.literal('DeleteCustomVerificationEmailTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDeleteCustomVerificationEmailTemplate: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteCustomVerificationEmailTemplate',
      description:
        '<p>Deletes an existing custom verification email template. </p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DeleteCustomVerificationEmailTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionDeleteIdentity: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteIdentity',
      description:
        '<p>Deletes the specified identity (an email address or a domain) from the list of verified identities.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Identity: v.string(),
        Action: v.literal('DeleteIdentity'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDeleteIdentity: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteIdentity',
      description:
        '<p>Deletes the specified identity (an email address or a domain) from the list of verified identities.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DeleteIdentity'), Version: v.literal('2010-12-01') })),
  getActionDeleteIdentityPolicy: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteIdentityPolicy',
      description:
        '<p>Deletes the specified sending authorization policy for the given identity (an email address or a domain). This API returns successfully even if a policy with the specified name does not exist.</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Identity: v.string(),
        PolicyName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        Action: v.literal('DeleteIdentityPolicy'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDeleteIdentityPolicy: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteIdentityPolicy',
      description:
        '<p>Deletes the specified sending authorization policy for the given identity (an email address or a domain). This API returns successfully even if a policy with the specified name does not exist.</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DeleteIdentityPolicy'), Version: v.literal('2010-12-01') }),
    ),
  getActionDeleteReceiptFilter: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteReceiptFilter',
      description:
        '<p>Deletes the specified IP address filter.</p> <p>For information about managing IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-ip-filters.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        FilterName: v.string(),
        Action: v.literal('DeleteReceiptFilter'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDeleteReceiptFilter: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteReceiptFilter',
      description:
        '<p>Deletes the specified IP address filter.</p> <p>For information about managing IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-ip-filters.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DeleteReceiptFilter'), Version: v.literal('2010-12-01') }),
    ),
  getActionDeleteReceiptRule: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteReceiptRule',
      description:
        '<p>Deletes the specified receipt rule.</p> <p>For information about managing receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        RuleSetName: v.string(),
        RuleName: v.string(),
        Action: v.literal('DeleteReceiptRule'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDeleteReceiptRule: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteReceiptRule',
      description:
        '<p>Deletes the specified receipt rule.</p> <p>For information about managing receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DeleteReceiptRule'), Version: v.literal('2010-12-01') })),
  getActionDeleteReceiptRuleSet: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteReceiptRuleSet',
      description:
        '<p>Deletes the specified receipt rule set and all of the receipt rules it contains.</p> <note> <p>The currently active rule set cannot be deleted.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        RuleSetName: v.string(),
        Action: v.literal('DeleteReceiptRuleSet'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDeleteReceiptRuleSet: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteReceiptRuleSet',
      description:
        '<p>Deletes the specified receipt rule set and all of the receipt rules it contains.</p> <note> <p>The currently active rule set cannot be deleted.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DeleteReceiptRuleSet'), Version: v.literal('2010-12-01') }),
    ),
  getActionDeleteTemplate: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteTemplate',
      description:
        '<p>Deletes an email template.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateName: v.string(),
        Action: v.literal('DeleteTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDeleteTemplate: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteTemplate',
      description:
        '<p>Deletes an email template.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DeleteTemplate'), Version: v.literal('2010-12-01') })),
  getActionDeleteVerifiedEmailAddress: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteVerifiedEmailAddress',
      description:
        'Deprecated. Use the <code>DeleteIdentity</code> operation to delete email addresses and domains.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EmailAddress: v.string(),
        Action: v.literal('DeleteVerifiedEmailAddress'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDeleteVerifiedEmailAddress: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteVerifiedEmailAddress',
      description:
        'Deprecated. Use the <code>DeleteIdentity</code> operation to delete email addresses and domains.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DeleteVerifiedEmailAddress'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionDescribeActiveReceiptRuleSet: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeActiveReceiptRuleSet',
      description:
        '<p>Returns the metadata and receipt rules for the receipt rule set that is currently active.</p> <p>For information about setting up receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeActiveReceiptRuleSet'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDescribeActiveReceiptRuleSet: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeActiveReceiptRuleSet',
      description:
        '<p>Returns the metadata and receipt rules for the receipt rule set that is currently active.</p> <p>For information about setting up receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeActiveReceiptRuleSet'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionDescribeConfigurationSet: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeConfigurationSet',
      description:
        '<p>Returns the details of the specified configuration set. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.string(),
        ConfigurationSetAttributeNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConfigurationSetAttributeSchema),
          ),
        ),
        Action: v.literal('DescribeConfigurationSet'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDescribeConfigurationSet: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeConfigurationSet',
      description:
        '<p>Returns the details of the specified configuration set. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DescribeConfigurationSet'), Version: v.literal('2010-12-01') }),
    ),
  getActionDescribeReceiptRule: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeReceiptRule',
      description:
        '<p>Returns the details of the specified receipt rule.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        RuleSetName: v.string(),
        RuleName: v.string(),
        Action: v.literal('DescribeReceiptRule'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDescribeReceiptRule: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeReceiptRule',
      description:
        '<p>Returns the details of the specified receipt rule.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DescribeReceiptRule'), Version: v.literal('2010-12-01') }),
    ),
  getActionDescribeReceiptRuleSet: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeReceiptRuleSet',
      description:
        '<p>Returns the details of the specified receipt rule set.</p> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        RuleSetName: v.string(),
        Action: v.literal('DescribeReceiptRuleSet'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDescribeReceiptRuleSet: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeReceiptRuleSet',
      description:
        '<p>Returns the details of the specified receipt rule set.</p> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DescribeReceiptRuleSet'), Version: v.literal('2010-12-01') }),
    ),
  getActionGetAccountSendingEnabled: oc
    .route({
      method: 'GET',
      path: '/#Action=GetAccountSendingEnabled',
      description:
        '<p>Returns the email sending status of the Amazon SES account for the current region.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('GetAccountSendingEnabled'), Version: v.literal('2010-12-01') }),
    ),
  postActionGetAccountSendingEnabled: oc
    .route({
      method: 'POST',
      path: '/#Action=GetAccountSendingEnabled',
      description:
        '<p>Returns the email sending status of the Amazon SES account for the current region.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('GetAccountSendingEnabled'), Version: v.literal('2010-12-01') }),
    ),
  getActionGetCustomVerificationEmailTemplate: oc
    .route({
      method: 'GET',
      path: '/#Action=GetCustomVerificationEmailTemplate',
      description:
        '<p>Returns the custom email verification template for the template name you specify.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateName: v.string(),
        Action: v.literal('GetCustomVerificationEmailTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionGetCustomVerificationEmailTemplate: oc
    .route({
      method: 'POST',
      path: '/#Action=GetCustomVerificationEmailTemplate',
      description:
        '<p>Returns the custom email verification template for the template name you specify.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('GetCustomVerificationEmailTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionGetIdentityDkimAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=GetIdentityDkimAttributes',
      description:
        '<p>Returns the current status of Easy DKIM signing for an entity. For domain name identities, this operation also returns the DKIM tokens that are required for Easy DKIM signing, and whether Amazon SES has successfully verified that these tokens have been published.</p> <p>This operation takes a list of identities as input and returns the following information for each:</p> <ul> <li> <p>Whether Easy DKIM signing is enabled or disabled.</p> </li> <li> <p>A set of DKIM tokens that represent the identity. If the identity is an email address, the tokens represent the domain of that address.</p> </li> <li> <p>Whether Amazon SES has successfully verified the DKIM tokens published in the domain\'s DNS. This information is only returned for domain name identities, not for email addresses.</p> </li> </ul> <p>This operation is throttled at one request per second and can only get DKIM attributes for up to 100 identities at a time.</p> <p>For more information about creating DNS records using DKIM tokens, go to the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim-dns-records.html">Amazon SES Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Identities: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(IdentitySchema),
        ),
        Action: v.literal('GetIdentityDkimAttributes'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionGetIdentityDkimAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=GetIdentityDkimAttributes',
      description:
        '<p>Returns the current status of Easy DKIM signing for an entity. For domain name identities, this operation also returns the DKIM tokens that are required for Easy DKIM signing, and whether Amazon SES has successfully verified that these tokens have been published.</p> <p>This operation takes a list of identities as input and returns the following information for each:</p> <ul> <li> <p>Whether Easy DKIM signing is enabled or disabled.</p> </li> <li> <p>A set of DKIM tokens that represent the identity. If the identity is an email address, the tokens represent the domain of that address.</p> </li> <li> <p>Whether Amazon SES has successfully verified the DKIM tokens published in the domain\'s DNS. This information is only returned for domain name identities, not for email addresses.</p> </li> </ul> <p>This operation is throttled at one request per second and can only get DKIM attributes for up to 100 identities at a time.</p> <p>For more information about creating DNS records using DKIM tokens, go to the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim-dns-records.html">Amazon SES Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('GetIdentityDkimAttributes'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionGetIdentityMailFromDomainAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=GetIdentityMailFromDomainAttributes',
      description:
        '<p>Returns the custom MAIL FROM attributes for a list of identities (email addresses : domains).</p> <p>This operation is throttled at one request per second and can only get custom MAIL FROM attributes for up to 100 identities at a time.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Identities: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(IdentitySchema),
        ),
        Action: v.literal('GetIdentityMailFromDomainAttributes'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionGetIdentityMailFromDomainAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=GetIdentityMailFromDomainAttributes',
      description:
        '<p>Returns the custom MAIL FROM attributes for a list of identities (email addresses : domains).</p> <p>This operation is throttled at one request per second and can only get custom MAIL FROM attributes for up to 100 identities at a time.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('GetIdentityMailFromDomainAttributes'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionGetIdentityNotificationAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=GetIdentityNotificationAttributes',
      description:
        '<p>Given a list of verified identities (email addresses and/or domains), returns a structure describing identity notification attributes.</p> <p>This operation is throttled at one request per second and can only get notification attributes for up to 100 identities at a time.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Identities: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(IdentitySchema),
        ),
        Action: v.literal('GetIdentityNotificationAttributes'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionGetIdentityNotificationAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=GetIdentityNotificationAttributes',
      description:
        '<p>Given a list of verified identities (email addresses and/or domains), returns a structure describing identity notification attributes.</p> <p>This operation is throttled at one request per second and can only get notification attributes for up to 100 identities at a time.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('GetIdentityNotificationAttributes'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionGetIdentityPolicies: oc
    .route({
      method: 'GET',
      path: '/#Action=GetIdentityPolicies',
      description:
        '<p>Returns the requested sending authorization policies for the given identity (an email address or a domain). The policies are returned as a map of policy names to policy contents. You can retrieve a maximum of 20 policies at a time.</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Identity: v.string(),
        PolicyNames: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PolicyNameSchema),
        ),
        Action: v.literal('GetIdentityPolicies'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionGetIdentityPolicies: oc
    .route({
      method: 'POST',
      path: '/#Action=GetIdentityPolicies',
      description:
        '<p>Returns the requested sending authorization policies for the given identity (an email address or a domain). The policies are returned as a map of policy names to policy contents. You can retrieve a maximum of 20 policies at a time.</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('GetIdentityPolicies'), Version: v.literal('2010-12-01') }),
    ),
  getActionGetIdentityVerificationAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=GetIdentityVerificationAttributes',
      description:
        '<p>Given a list of identities (email addresses and/or domains), returns the verification status and (for domain identities) the verification token for each identity.</p> <p>The verification status of an email address is "Pending" until the email address owner clicks the link within the verification email that Amazon SES sent to that address. If the email address owner clicks the link within 24 hours, the verification status of the email address changes to "Success". If the link is not clicked within 24 hours, the verification status changes to "Failed." In that case, if you still want to verify the email address, you must restart the verification process from the beginning.</p> <p>For domain identities, the domain\'s verification status is "Pending" as Amazon SES searches for the required TXT record in the DNS settings of the domain. When Amazon SES detects the record, the domain\'s verification status changes to "Success". If Amazon SES is unable to detect the record within 72 hours, the domain\'s verification status changes to "Failed." In that case, if you still want to verify the domain, you must restart the verification process from the beginning.</p> <p>This operation is throttled at one request per second and can only get verification attributes for up to 100 identities at a time.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Identities: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(IdentitySchema),
        ),
        Action: v.literal('GetIdentityVerificationAttributes'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionGetIdentityVerificationAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=GetIdentityVerificationAttributes',
      description:
        '<p>Given a list of identities (email addresses and/or domains), returns the verification status and (for domain identities) the verification token for each identity.</p> <p>The verification status of an email address is "Pending" until the email address owner clicks the link within the verification email that Amazon SES sent to that address. If the email address owner clicks the link within 24 hours, the verification status of the email address changes to "Success". If the link is not clicked within 24 hours, the verification status changes to "Failed." In that case, if you still want to verify the email address, you must restart the verification process from the beginning.</p> <p>For domain identities, the domain\'s verification status is "Pending" as Amazon SES searches for the required TXT record in the DNS settings of the domain. When Amazon SES detects the record, the domain\'s verification status changes to "Success". If Amazon SES is unable to detect the record within 72 hours, the domain\'s verification status changes to "Failed." In that case, if you still want to verify the domain, you must restart the verification process from the beginning.</p> <p>This operation is throttled at one request per second and can only get verification attributes for up to 100 identities at a time.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('GetIdentityVerificationAttributes'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionGetSendQuota: oc
    .route({
      method: 'GET',
      path: '/#Action=GetSendQuota',
      description:
        '<p>Provides the sending limits for the Amazon SES account. </p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('GetSendQuota'), Version: v.literal('2010-12-01') })),
  postActionGetSendQuota: oc
    .route({
      method: 'POST',
      path: '/#Action=GetSendQuota',
      description:
        '<p>Provides the sending limits for the Amazon SES account. </p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('GetSendQuota'), Version: v.literal('2010-12-01') })),
  getActionGetSendStatistics: oc
    .route({
      method: 'GET',
      path: '/#Action=GetSendStatistics',
      description:
        '<p>Provides sending statistics for the current AWS Region. The result is a list of data points, representing the last two weeks of sending activity. Each data point in the list contains statistics for a 15-minute period of time.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('GetSendStatistics'), Version: v.literal('2010-12-01') })),
  postActionGetSendStatistics: oc
    .route({
      method: 'POST',
      path: '/#Action=GetSendStatistics',
      description:
        '<p>Provides sending statistics for the current AWS Region. The result is a list of data points, representing the last two weeks of sending activity. Each data point in the list contains statistics for a 15-minute period of time.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('GetSendStatistics'), Version: v.literal('2010-12-01') })),
  getActionGetTemplate: oc
    .route({
      method: 'GET',
      path: '/#Action=GetTemplate',
      description:
        '<p>Displays the template object (which includes the Subject line, HTML part and text part) for the template you specify.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateName: v.string(),
        Action: v.literal('GetTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionGetTemplate: oc
    .route({
      method: 'POST',
      path: '/#Action=GetTemplate',
      description:
        '<p>Displays the template object (which includes the Subject line, HTML part and text part) for the template you specify.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('GetTemplate'), Version: v.literal('2010-12-01') })),
  getActionListConfigurationSets: oc
    .route({
      method: 'GET',
      path: '/#Action=ListConfigurationSets',
      description:
        '<p>Provides a list of the configuration sets associated with your Amazon SES account in the current AWS Region. For information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Monitoring Your Amazon SES Sending Activity</a> in the <i>Amazon SES Developer Guide.</i> </p> <p>You can execute this operation no more than once per second. This operation will return up to 1,000 configuration sets each time it is run. If your Amazon SES account has more than 1,000 configuration sets, this operation will also return a NextToken element. You can then execute the <code>ListConfigurationSets</code> operation again, passing the <code>NextToken</code> parameter and the value of the NextToken element to retrieve additional results.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        MaxItems: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Action: v.literal('ListConfigurationSets'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionListConfigurationSets: oc
    .route({
      method: 'POST',
      path: '/#Action=ListConfigurationSets',
      description:
        '<p>Provides a list of the configuration sets associated with your Amazon SES account in the current AWS Region. For information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Monitoring Your Amazon SES Sending Activity</a> in the <i>Amazon SES Developer Guide.</i> </p> <p>You can execute this operation no more than once per second. This operation will return up to 1,000 configuration sets each time it is run. If your Amazon SES account has more than 1,000 configuration sets, this operation will also return a NextToken element. You can then execute the <code>ListConfigurationSets</code> operation again, passing the <code>NextToken</code> parameter and the value of the NextToken element to retrieve additional results.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('ListConfigurationSets'), Version: v.literal('2010-12-01') }),
    ),
  getActionListCustomVerificationEmailTemplates: oc
    .route({
      method: 'GET',
      path: '/#Action=ListCustomVerificationEmailTemplates',
      description:
        '<p>Lists the existing custom verification email templates for your account in the current AWS Region.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        Action: v.literal('ListCustomVerificationEmailTemplates'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionListCustomVerificationEmailTemplates: oc
    .route({
      method: 'POST',
      path: '/#Action=ListCustomVerificationEmailTemplates',
      description:
        '<p>Lists the existing custom verification email templates for your account in the current AWS Region.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListCustomVerificationEmailTemplates'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionListIdentities: oc
    .route({
      method: 'GET',
      path: '/#Action=ListIdentities',
      description:
        '<p>Returns a list containing all of the identities (email addresses and domains) for your AWS account in the current AWS Region, regardless of verification status.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        IdentityType: v.optional(v.picklist(['EmailAddress', 'Domain'])),
        NextToken: v.optional(v.string()),
        MaxItems: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Action: v.literal('ListIdentities'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionListIdentities: oc
    .route({
      method: 'POST',
      path: '/#Action=ListIdentities',
      description:
        '<p>Returns a list containing all of the identities (email addresses and domains) for your AWS account in the current AWS Region, regardless of verification status.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxItems: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListIdentities'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionListIdentityPolicies: oc
    .route({
      method: 'GET',
      path: '/#Action=ListIdentityPolicies',
      description:
        '<p>Returns a list of sending authorization policies that are attached to the given identity (an email address or a domain). This API returns only a list. If you want the actual policy content, you can use <code>GetIdentityPolicies</code>.</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Identity: v.string(),
        Action: v.literal('ListIdentityPolicies'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionListIdentityPolicies: oc
    .route({
      method: 'POST',
      path: '/#Action=ListIdentityPolicies',
      description:
        '<p>Returns a list of sending authorization policies that are attached to the given identity (an email address or a domain). This API returns only a list. If you want the actual policy content, you can use <code>GetIdentityPolicies</code>.</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('ListIdentityPolicies'), Version: v.literal('2010-12-01') }),
    ),
  getActionListReceiptFilters: oc
    .route({
      method: 'GET',
      path: '/#Action=ListReceiptFilters',
      description:
        '<p>Lists the IP address filters associated with your AWS account in the current AWS Region.</p> <p>For information about managing IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-ip-filters.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('ListReceiptFilters'), Version: v.literal('2010-12-01') })),
  postActionListReceiptFilters: oc
    .route({
      method: 'POST',
      path: '/#Action=ListReceiptFilters',
      description:
        '<p>Lists the IP address filters associated with your AWS account in the current AWS Region.</p> <p>For information about managing IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-ip-filters.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('ListReceiptFilters'), Version: v.literal('2010-12-01') })),
  getActionListReceiptRuleSets: oc
    .route({
      method: 'GET',
      path: '/#Action=ListReceiptRuleSets',
      description:
        '<p>Lists the receipt rule sets that exist under your AWS account in the current AWS Region. If there are additional receipt rule sets to be retrieved, you will receive a <code>NextToken</code> that you can provide to the next call to <code>ListReceiptRuleSets</code> to retrieve the additional entries.</p> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListReceiptRuleSets'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionListReceiptRuleSets: oc
    .route({
      method: 'POST',
      path: '/#Action=ListReceiptRuleSets',
      description:
        '<p>Lists the receipt rule sets that exist under your AWS account in the current AWS Region. If there are additional receipt rule sets to be retrieved, you will receive a <code>NextToken</code> that you can provide to the next call to <code>ListReceiptRuleSets</code> to retrieve the additional entries.</p> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('ListReceiptRuleSets'), Version: v.literal('2010-12-01') }),
    ),
  getActionListTemplates: oc
    .route({
      method: 'GET',
      path: '/#Action=ListTemplates',
      description:
        '<p>Lists the email templates present in your Amazon SES account in the current AWS Region.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        MaxItems: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Action: v.literal('ListTemplates'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionListTemplates: oc
    .route({
      method: 'POST',
      path: '/#Action=ListTemplates',
      description:
        '<p>Lists the email templates present in your Amazon SES account in the current AWS Region.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('ListTemplates'), Version: v.literal('2010-12-01') })),
  getActionListVerifiedEmailAddresses: oc
    .route({
      method: 'GET',
      path: '/#Action=ListVerifiedEmailAddresses',
      description:
        'Deprecated. Use the <code>ListIdentities</code> operation to list the email addresses and domains associated with your account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('ListVerifiedEmailAddresses'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionListVerifiedEmailAddresses: oc
    .route({
      method: 'POST',
      path: '/#Action=ListVerifiedEmailAddresses',
      description:
        'Deprecated. Use the <code>ListIdentities</code> operation to list the email addresses and domains associated with your account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('ListVerifiedEmailAddresses'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionPutConfigurationSetDeliveryOptions: oc
    .route({
      method: 'GET',
      path: '/#Action=PutConfigurationSetDeliveryOptions',
      description: 'Adds or updates the delivery options for a configuration set.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.string(),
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
              }),
            ),
            v.description(
              'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
            ),
          ),
        ),
        Action: v.literal('PutConfigurationSetDeliveryOptions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionPutConfigurationSetDeliveryOptions: oc
    .route({
      method: 'POST',
      path: '/#Action=PutConfigurationSetDeliveryOptions',
      description: 'Adds or updates the delivery options for a configuration set.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('PutConfigurationSetDeliveryOptions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionPutIdentityPolicy: oc
    .route({
      method: 'GET',
      path: '/#Action=PutIdentityPolicy',
      description:
        '<p>Adds or updates a sending authorization policy for the specified identity (an email address or a domain).</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Identity: v.string(),
        PolicyName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        Policy: v.pipe(v.string(), v.minCodePoints(1)),
        Action: v.literal('PutIdentityPolicy'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionPutIdentityPolicy: oc
    .route({
      method: 'POST',
      path: '/#Action=PutIdentityPolicy',
      description:
        '<p>Adds or updates a sending authorization policy for the specified identity (an email address or a domain).</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('PutIdentityPolicy'), Version: v.literal('2010-12-01') })),
  getActionReorderReceiptRuleSet: oc
    .route({
      method: 'GET',
      path: '/#Action=ReorderReceiptRuleSet',
      description:
        '<p>Reorders the receipt rules within a receipt rule set.</p> <note> <p>All of the rules in the rule set must be represented in this request. That is, this API will return an error if the reorder request doesn\'t explicitly position all of the rules.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        RuleSetName: v.string(),
        RuleNames: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReceiptRuleNameSchema),
        ),
        Action: v.literal('ReorderReceiptRuleSet'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionReorderReceiptRuleSet: oc
    .route({
      method: 'POST',
      path: '/#Action=ReorderReceiptRuleSet',
      description:
        '<p>Reorders the receipt rules within a receipt rule set.</p> <note> <p>All of the rules in the rule set must be represented in this request. That is, this API will return an error if the reorder request doesn\'t explicitly position all of the rules.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('ReorderReceiptRuleSet'), Version: v.literal('2010-12-01') }),
    ),
  getActionSendBounce: oc
    .route({
      method: 'GET',
      path: '/#Action=SendBounce',
      description:
        '<p>Generates and sends a bounce message to the sender of an email you received through Amazon SES. You can only use this API on an email up to 24 hours after you receive it.</p> <note> <p>You cannot use this API to send generic bounces for mail that was not received by Amazon SES.</p> </note> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        OriginalMessageId: v.string(),
        BounceSender: v.string(),
        Explanation: v.optional(v.string()),
        MessageDsn: v.optional(
          v.pipe(
            v.object({
              ReportingMta: v.intersect([
                ReportingMtaSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The reporting MTA that attempted to deliver the message, formatted as specified in <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a> (<code>mta-name-type; mta-name</code>). The default value is <code>dns; inbound-smtp.[region].amazonaws.com</code>.',
                  ),
                ),
              ]),
              ArrivalDate: v.optional(
                v.intersect([
                  ArrivalDateSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'When the message was received by the reporting mail transfer agent (MTA), in <a href="https://www.ietf.org/rfc/rfc0822.txt">RFC 822</a> date-time format.',
                    ),
                  ),
                ]),
              ),
              ExtensionFields: v.optional(
                v.intersect([
                  ExtensionFieldListSchema,
                  v.pipe(v.any(), v.description('Additional X-headers to include in the DSN.')),
                ]),
              ),
            }),
            v.description(
              '<p>Message-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
            ),
          ),
        ),
        BouncedRecipientInfoList: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(BouncedRecipientInfoSchema),
        ),
        BounceSenderArn: v.optional(v.string()),
        Action: v.literal('SendBounce'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionSendBounce: oc
    .route({
      method: 'POST',
      path: '/#Action=SendBounce',
      description:
        '<p>Generates and sends a bounce message to the sender of an email you received through Amazon SES. You can only use this API on an email up to 24 hours after you receive it.</p> <note> <p>You cannot use this API to send generic bounces for mail that was not received by Amazon SES.</p> </note> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('SendBounce'), Version: v.literal('2010-12-01') })),
  getActionSendBulkTemplatedEmail: oc
    .route({
      method: 'GET',
      path: '/#Action=SendBulkTemplatedEmail',
      description:
        '<p>Composes an email message to multiple destinations. The message body is created using an email template.</p> <p>In order to send email using the <code>SendBulkTemplatedEmail</code> operation, your call to the API must meet the following requirements:</p> <ul> <li> <p>The call must refer to an existing email template. You can create email templates using the <a>CreateTemplate</a> operation.</p> </li> <li> <p>The message must be sent from a verified email address or domain.</p> </li> <li> <p>If your account is still in the Amazon SES sandbox, you may only send to verified addresses or domains, or to email addresses associated with the Amazon SES Mailbox Simulator. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Verifying Email Addresses and Domains</a> in the <i>Amazon SES Developer Guide.</i> </p> </li> <li> <p>The maximum message size is 10 MB.</p> </li> <li> <p>Each <code>Destination</code> parameter must include at least one recipient email address. The recipient address can be a To: address, a CC: address, or a BCC: address. If a recipient email address is invalid (that is, it is not in the format <i>UserName@[SubDomain.]Domain.TopLevelDomain</i>), the entire message will be rejected, even if the message contains other recipients that are valid.</p> </li> <li> <p>The message may not include more than 50 recipients, across the To:, CC: and BCC: fields. If you need to send an email message to a larger audience, you can divide your recipient list into groups of 50 or fewer, and then call the <code>SendBulkTemplatedEmail</code> operation several times to send the message to each group.</p> </li> <li> <p>The number of destinations you can contact in a single call to the API may be limited by your account\'s maximum sending rate.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Source: v.string(),
        SourceArn: v.optional(v.string()),
        ReplyToAddresses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AddressSchema),
          ),
        ),
        ReturnPath: v.optional(v.string()),
        ReturnPathArn: v.optional(v.string()),
        ConfigurationSetName: v.optional(v.string()),
        DefaultTags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MessageTagSchema),
          ),
        ),
        Template: v.string(),
        TemplateArn: v.optional(v.string()),
        DefaultTemplateData: v.optional(v.pipe(v.string(), v.maxCodePoints(262144))),
        Destinations: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(BulkEmailDestinationSchema),
        ),
        Action: v.literal('SendBulkTemplatedEmail'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionSendBulkTemplatedEmail: oc
    .route({
      method: 'POST',
      path: '/#Action=SendBulkTemplatedEmail',
      description:
        '<p>Composes an email message to multiple destinations. The message body is created using an email template.</p> <p>In order to send email using the <code>SendBulkTemplatedEmail</code> operation, your call to the API must meet the following requirements:</p> <ul> <li> <p>The call must refer to an existing email template. You can create email templates using the <a>CreateTemplate</a> operation.</p> </li> <li> <p>The message must be sent from a verified email address or domain.</p> </li> <li> <p>If your account is still in the Amazon SES sandbox, you may only send to verified addresses or domains, or to email addresses associated with the Amazon SES Mailbox Simulator. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Verifying Email Addresses and Domains</a> in the <i>Amazon SES Developer Guide.</i> </p> </li> <li> <p>The maximum message size is 10 MB.</p> </li> <li> <p>Each <code>Destination</code> parameter must include at least one recipient email address. The recipient address can be a To: address, a CC: address, or a BCC: address. If a recipient email address is invalid (that is, it is not in the format <i>UserName@[SubDomain.]Domain.TopLevelDomain</i>), the entire message will be rejected, even if the message contains other recipients that are valid.</p> </li> <li> <p>The message may not include more than 50 recipients, across the To:, CC: and BCC: fields. If you need to send an email message to a larger audience, you can divide your recipient list into groups of 50 or fewer, and then call the <code>SendBulkTemplatedEmail</code> operation several times to send the message to each group.</p> </li> <li> <p>The number of destinations you can contact in a single call to the API may be limited by your account\'s maximum sending rate.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('SendBulkTemplatedEmail'), Version: v.literal('2010-12-01') }),
    ),
  getActionSendCustomVerificationEmail: oc
    .route({
      method: 'GET',
      path: '/#Action=SendCustomVerificationEmail',
      description:
        '<p>Adds an email address to the list of identities for your Amazon SES account in the current AWS Region and attempts to verify it. As a result of executing this operation, a customized verification email is sent to the specified address.</p> <p>To use this operation, you must first create a custom verification email template. For more information about creating and using custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EmailAddress: v.string(),
        TemplateName: v.string(),
        ConfigurationSetName: v.optional(v.string()),
        Action: v.literal('SendCustomVerificationEmail'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionSendCustomVerificationEmail: oc
    .route({
      method: 'POST',
      path: '/#Action=SendCustomVerificationEmail',
      description:
        '<p>Adds an email address to the list of identities for your Amazon SES account in the current AWS Region and attempts to verify it. As a result of executing this operation, a customized verification email is sent to the specified address.</p> <p>To use this operation, you must first create a custom verification email template. For more information about creating and using custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('SendCustomVerificationEmail'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionSendEmail: oc
    .route({
      method: 'GET',
      path: '/#Action=SendEmail',
      description:
        '<p>Composes an email message and immediately queues it for sending. In order to send email using the <code>SendEmail</code> operation, your message must meet the following requirements:</p> <ul> <li> <p>The message must be sent from a verified email address or domain. If you attempt to send email using a non-verified address or domain, the operation will result in an "Email address not verified" error. </p> </li> <li> <p>If your account is still in the Amazon SES sandbox, you may only send to verified addresses or domains, or to email addresses associated with the Amazon SES Mailbox Simulator. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Verifying Email Addresses and Domains</a> in the <i>Amazon SES Developer Guide.</i> </p> </li> <li> <p>The maximum message size is 10 MB.</p> </li> <li> <p>The message must include at least one recipient email address. The recipient address can be a To: address, a CC: address, or a BCC: address. If a recipient email address is invalid (that is, it is not in the format <i>UserName@[SubDomain.]Domain.TopLevelDomain</i>), the entire message will be rejected, even if the message contains other recipients that are valid.</p> </li> <li> <p>The message may not include more than 50 recipients, across the To:, CC: and BCC: fields. If you need to send an email message to a larger audience, you can divide your recipient list into groups of 50 or fewer, and then call the <code>SendEmail</code> operation several times to send the message to each group.</p> </li> </ul> <important> <p>For every message that you send, the total number of recipients (including each recipient in the To:, CC: and BCC: fields) is counted against the maximum number of emails you can send in a 24-hour period (your <i>sending quota</i>). For more information about sending quotas in Amazon SES, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/manage-sending-limits.html">Managing Your Amazon SES Sending Limits</a> in the <i>Amazon SES Developer Guide.</i> </p> </important>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Source: v.string(),
        Destination: v.pipe(
          v.partial(
            v.object({
              ToAddresses: v.intersect([
                AddressListSchema,
                v.pipe(
                  v.any(),
                  v.description('The recipients to place on the To: line of the message.'),
                ),
              ]),
              CcAddresses: v.intersect([
                AddressListSchema,
                v.pipe(
                  v.any(),
                  v.description('The recipients to place on the CC: line of the message.'),
                ),
              ]),
              BccAddresses: v.intersect([
                AddressListSchema,
                v.pipe(
                  v.any(),
                  v.description('The recipients to place on the BCC: line of the message.'),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
          ),
        ),
        Message: v.pipe(
          v.object({
            Subject: v.intersect([
              ContentSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The subject of the message: A short summary of the content, which will appear in the recipient's inbox.",
                ),
              ),
            ]),
            Body: v.intersect([BodySchema, v.pipe(v.any(), v.description('The message body.'))]),
          }),
          v.description('Represents the message to be sent, composed of a subject and a body.'),
        ),
        ReplyToAddresses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AddressSchema),
          ),
        ),
        ReturnPath: v.optional(v.string()),
        SourceArn: v.optional(v.string()),
        ReturnPathArn: v.optional(v.string()),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MessageTagSchema),
          ),
        ),
        ConfigurationSetName: v.optional(v.string()),
        Action: v.literal('SendEmail'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionSendEmail: oc
    .route({
      method: 'POST',
      path: '/#Action=SendEmail',
      description:
        '<p>Composes an email message and immediately queues it for sending. In order to send email using the <code>SendEmail</code> operation, your message must meet the following requirements:</p> <ul> <li> <p>The message must be sent from a verified email address or domain. If you attempt to send email using a non-verified address or domain, the operation will result in an "Email address not verified" error. </p> </li> <li> <p>If your account is still in the Amazon SES sandbox, you may only send to verified addresses or domains, or to email addresses associated with the Amazon SES Mailbox Simulator. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Verifying Email Addresses and Domains</a> in the <i>Amazon SES Developer Guide.</i> </p> </li> <li> <p>The maximum message size is 10 MB.</p> </li> <li> <p>The message must include at least one recipient email address. The recipient address can be a To: address, a CC: address, or a BCC: address. If a recipient email address is invalid (that is, it is not in the format <i>UserName@[SubDomain.]Domain.TopLevelDomain</i>), the entire message will be rejected, even if the message contains other recipients that are valid.</p> </li> <li> <p>The message may not include more than 50 recipients, across the To:, CC: and BCC: fields. If you need to send an email message to a larger audience, you can divide your recipient list into groups of 50 or fewer, and then call the <code>SendEmail</code> operation several times to send the message to each group.</p> </li> </ul> <important> <p>For every message that you send, the total number of recipients (including each recipient in the To:, CC: and BCC: fields) is counted against the maximum number of emails you can send in a 24-hour period (your <i>sending quota</i>). For more information about sending quotas in Amazon SES, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/manage-sending-limits.html">Managing Your Amazon SES Sending Limits</a> in the <i>Amazon SES Developer Guide.</i> </p> </important>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('SendEmail'), Version: v.literal('2010-12-01') })),
  getActionSendRawEmail: oc
    .route({
      method: 'GET',
      path: '/#Action=SendRawEmail',
      description:
        '<p>Composes an email message and immediately queues it for sending.</p> <p>This operation is more flexible than the <code>SendEmail</code> API operation. When you use the <code>SendRawEmail</code> operation, you can specify the headers of the message as well as its content. This flexibility is useful, for example, when you want to send a multipart MIME email (such a message that contains both a text and an HTML version). You can also use this operation to send messages that include attachments.</p> <p>The <code>SendRawEmail</code> operation has the following requirements:</p> <ul> <li> <p>You can only send email from <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">verified email addresses or domains</a>. If you try to send email from an address that isn\'t verified, the operation results in an "Email address not verified" error.</p> </li> <li> <p>If your account is still in the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/request-production-access.html">Amazon SES sandbox</a>, you can only send email to other verified addresses in your account, or to addresses that are associated with the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mailbox-simulator.html">Amazon SES mailbox simulator</a>.</p> </li> <li> <p>The maximum message size, including attachments, is 10 MB.</p> </li> <li> <p>Each message has to include at least one recipient address. A recipient address includes any address on the To:, CC:, or BCC: lines.</p> </li> <li> <p>If you send a single message to more than one recipient address, and one of the recipient addresses isn\'t in a valid format (that is, it\'s not in the format <i>UserName@[SubDomain.]Domain.TopLevelDomain</i>), Amazon SES rejects the entire message, even if the other addresses are valid.</p> </li> <li> <p>Each message can include up to 50 recipient addresses across the To:, CC:, or BCC: lines. If you need to send a single message to more than 50 recipients, you have to split the list of recipient addresses into groups of less than 50 recipients, and send separate messages to each group.</p> </li> <li> <p>Amazon SES allows you to specify 8-bit Content-Transfer-Encoding for MIME message parts. However, if Amazon SES has to modify the contents of your message (for example, if you use open and click tracking), 8-bit content isn\'t preserved. For this reason, we highly recommend that you encode all content that isn\'t 7-bit ASCII. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html#send-email-mime-encoding">MIME Encoding</a> in the <i>Amazon SES Developer Guide</i>.</p> </li> </ul> <p>Additionally, keep the following considerations in mind when using the <code>SendRawEmail</code> operation:</p> <ul> <li> <p>Although you can customize the message headers when using the <code>SendRawEmail</code> operation, Amazon SES will automatically apply its own <code>Message-ID</code> and <code>Date</code> headers; if you passed these headers when creating the message, they will be overwritten by the values that Amazon SES provides.</p> </li> <li> <p>If you are using sending authorization to send on behalf of another user, <code>SendRawEmail</code> enables you to specify the cross-account identity for the email\'s Source, From, and Return-Path parameters in one of two ways: you can pass optional parameters <code>SourceArn</code>, <code>FromArn</code>, and/or <code>ReturnPathArn</code> to the API, or you can include the following X-headers in the header of your raw email:</p> <ul> <li> <p> <code>X-SES-SOURCE-ARN</code> </p> </li> <li> <p> <code>X-SES-FROM-ARN</code> </p> </li> <li> <p> <code>X-SES-RETURN-PATH-ARN</code> </p> </li> </ul> <important> <p>Don\'t include these X-headers in the DKIM signature. Amazon SES removes these before it sends the email.</p> </important> <p>If you only specify the <code>SourceIdentityArn</code> parameter, Amazon SES sets the From and Return-Path addresses to the same identity that you specified.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Using Sending Authorization with Amazon SES</a> in the <i>Amazon SES Developer Guide.</i> </p> </li> <li> <p>For every message that you send, the total number of recipients (including each recipient in the To:, CC: and BCC: fields) is counted against the maximum number of emails you can send in a 24-hour period (your <i>sending quota</i>). For more information about sending quotas in Amazon SES, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/manage-sending-limits.html">Managing Your Amazon SES Sending Limits</a> in the <i>Amazon SES Developer Guide.</i> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Source: v.optional(v.string()),
        Destinations: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AddressSchema),
          ),
        ),
        RawMessage: v.pipe(
          v.object({
            Data: v.intersect([
              RawMessageDataSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The raw data of the message. This data needs to base64-encoded if you are accessing Amazon SES directly through the HTTPS interface. If you are accessing Amazon SES using an AWS SDK, the SDK takes care of the base 64-encoding for you. In all cases, the client must ensure that the message format complies with Internet email standards regarding email header fields, MIME types, and MIME encoding.</p> <p>The To:, CC:, and BCC: headers in the raw message can contain a group list.</p> <p>If you are using <code>SendRawEmail</code> with sending authorization, you can include X-headers in the raw message to specify the "Source," "From," and "Return-Path" addresses. For more information, see the documentation for <code>SendRawEmail</code>. </p> <important> <p>Do not include these X-headers in the DKIM signature, because they are removed by Amazon SES before sending the email.</p> </important> <p>For more information, go to the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html">Amazon SES Developer Guide</a>.</p>',
                ),
              ),
            ]),
          }),
          v.description('Represents the raw data of the message.'),
        ),
        FromArn: v.optional(v.string()),
        SourceArn: v.optional(v.string()),
        ReturnPathArn: v.optional(v.string()),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MessageTagSchema),
          ),
        ),
        ConfigurationSetName: v.optional(v.string()),
        Action: v.literal('SendRawEmail'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionSendRawEmail: oc
    .route({
      method: 'POST',
      path: '/#Action=SendRawEmail',
      description:
        '<p>Composes an email message and immediately queues it for sending.</p> <p>This operation is more flexible than the <code>SendEmail</code> API operation. When you use the <code>SendRawEmail</code> operation, you can specify the headers of the message as well as its content. This flexibility is useful, for example, when you want to send a multipart MIME email (such a message that contains both a text and an HTML version). You can also use this operation to send messages that include attachments.</p> <p>The <code>SendRawEmail</code> operation has the following requirements:</p> <ul> <li> <p>You can only send email from <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">verified email addresses or domains</a>. If you try to send email from an address that isn\'t verified, the operation results in an "Email address not verified" error.</p> </li> <li> <p>If your account is still in the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/request-production-access.html">Amazon SES sandbox</a>, you can only send email to other verified addresses in your account, or to addresses that are associated with the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mailbox-simulator.html">Amazon SES mailbox simulator</a>.</p> </li> <li> <p>The maximum message size, including attachments, is 10 MB.</p> </li> <li> <p>Each message has to include at least one recipient address. A recipient address includes any address on the To:, CC:, or BCC: lines.</p> </li> <li> <p>If you send a single message to more than one recipient address, and one of the recipient addresses isn\'t in a valid format (that is, it\'s not in the format <i>UserName@[SubDomain.]Domain.TopLevelDomain</i>), Amazon SES rejects the entire message, even if the other addresses are valid.</p> </li> <li> <p>Each message can include up to 50 recipient addresses across the To:, CC:, or BCC: lines. If you need to send a single message to more than 50 recipients, you have to split the list of recipient addresses into groups of less than 50 recipients, and send separate messages to each group.</p> </li> <li> <p>Amazon SES allows you to specify 8-bit Content-Transfer-Encoding for MIME message parts. However, if Amazon SES has to modify the contents of your message (for example, if you use open and click tracking), 8-bit content isn\'t preserved. For this reason, we highly recommend that you encode all content that isn\'t 7-bit ASCII. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html#send-email-mime-encoding">MIME Encoding</a> in the <i>Amazon SES Developer Guide</i>.</p> </li> </ul> <p>Additionally, keep the following considerations in mind when using the <code>SendRawEmail</code> operation:</p> <ul> <li> <p>Although you can customize the message headers when using the <code>SendRawEmail</code> operation, Amazon SES will automatically apply its own <code>Message-ID</code> and <code>Date</code> headers; if you passed these headers when creating the message, they will be overwritten by the values that Amazon SES provides.</p> </li> <li> <p>If you are using sending authorization to send on behalf of another user, <code>SendRawEmail</code> enables you to specify the cross-account identity for the email\'s Source, From, and Return-Path parameters in one of two ways: you can pass optional parameters <code>SourceArn</code>, <code>FromArn</code>, and/or <code>ReturnPathArn</code> to the API, or you can include the following X-headers in the header of your raw email:</p> <ul> <li> <p> <code>X-SES-SOURCE-ARN</code> </p> </li> <li> <p> <code>X-SES-FROM-ARN</code> </p> </li> <li> <p> <code>X-SES-RETURN-PATH-ARN</code> </p> </li> </ul> <important> <p>Don\'t include these X-headers in the DKIM signature. Amazon SES removes these before it sends the email.</p> </important> <p>If you only specify the <code>SourceIdentityArn</code> parameter, Amazon SES sets the From and Return-Path addresses to the same identity that you specified.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Using Sending Authorization with Amazon SES</a> in the <i>Amazon SES Developer Guide.</i> </p> </li> <li> <p>For every message that you send, the total number of recipients (including each recipient in the To:, CC: and BCC: fields) is counted against the maximum number of emails you can send in a 24-hour period (your <i>sending quota</i>). For more information about sending quotas in Amazon SES, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/manage-sending-limits.html">Managing Your Amazon SES Sending Limits</a> in the <i>Amazon SES Developer Guide.</i> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('SendRawEmail'), Version: v.literal('2010-12-01') })),
  getActionSendTemplatedEmail: oc
    .route({
      method: 'GET',
      path: '/#Action=SendTemplatedEmail',
      description:
        '<p>Composes an email message using an email template and immediately queues it for sending.</p> <p>In order to send email using the <code>SendTemplatedEmail</code> operation, your call to the API must meet the following requirements:</p> <ul> <li> <p>The call must refer to an existing email template. You can create email templates using the <a>CreateTemplate</a> operation.</p> </li> <li> <p>The message must be sent from a verified email address or domain.</p> </li> <li> <p>If your account is still in the Amazon SES sandbox, you may only send to verified addresses or domains, or to email addresses associated with the Amazon SES Mailbox Simulator. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Verifying Email Addresses and Domains</a> in the <i>Amazon SES Developer Guide.</i> </p> </li> <li> <p>The maximum message size is 10 MB.</p> </li> <li> <p>Calls to the <code>SendTemplatedEmail</code> operation may only include one <code>Destination</code> parameter. A destination is a set of recipients who will receive the same version of the email. The <code>Destination</code> parameter can include up to 50 recipients, across the To:, CC: and BCC: fields.</p> </li> <li> <p>The <code>Destination</code> parameter must include at least one recipient email address. The recipient address can be a To: address, a CC: address, or a BCC: address. If a recipient email address is invalid (that is, it is not in the format <i>UserName@[SubDomain.]Domain.TopLevelDomain</i>), the entire message will be rejected, even if the message contains other recipients that are valid.</p> </li> </ul> <important> <p>If your call to the <code>SendTemplatedEmail</code> operation includes all of the required parameters, Amazon SES accepts it and returns a Message ID. However, if Amazon SES can\'t render the email because the template contains errors, it doesn\'t send the email. Additionally, because it already accepted the message, Amazon SES doesn\'t return a message stating that it was unable to send the email.</p> <p>For these reasons, we highly recommend that you set up Amazon SES to send you notifications when Rendering Failure events occur. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Sending Personalized Email Using the Amazon SES API</a> in the <i>Amazon Simple Email Service Developer Guide</i>.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Source: v.string(),
        Destination: v.pipe(
          v.partial(
            v.object({
              ToAddresses: v.intersect([
                AddressListSchema,
                v.pipe(
                  v.any(),
                  v.description('The recipients to place on the To: line of the message.'),
                ),
              ]),
              CcAddresses: v.intersect([
                AddressListSchema,
                v.pipe(
                  v.any(),
                  v.description('The recipients to place on the CC: line of the message.'),
                ),
              ]),
              BccAddresses: v.intersect([
                AddressListSchema,
                v.pipe(
                  v.any(),
                  v.description('The recipients to place on the BCC: line of the message.'),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
          ),
        ),
        ReplyToAddresses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AddressSchema),
          ),
        ),
        ReturnPath: v.optional(v.string()),
        SourceArn: v.optional(v.string()),
        ReturnPathArn: v.optional(v.string()),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MessageTagSchema),
          ),
        ),
        ConfigurationSetName: v.optional(v.string()),
        Template: v.string(),
        TemplateArn: v.optional(v.string()),
        TemplateData: v.pipe(v.string(), v.maxCodePoints(262144)),
        Action: v.literal('SendTemplatedEmail'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionSendTemplatedEmail: oc
    .route({
      method: 'POST',
      path: '/#Action=SendTemplatedEmail',
      description:
        '<p>Composes an email message using an email template and immediately queues it for sending.</p> <p>In order to send email using the <code>SendTemplatedEmail</code> operation, your call to the API must meet the following requirements:</p> <ul> <li> <p>The call must refer to an existing email template. You can create email templates using the <a>CreateTemplate</a> operation.</p> </li> <li> <p>The message must be sent from a verified email address or domain.</p> </li> <li> <p>If your account is still in the Amazon SES sandbox, you may only send to verified addresses or domains, or to email addresses associated with the Amazon SES Mailbox Simulator. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Verifying Email Addresses and Domains</a> in the <i>Amazon SES Developer Guide.</i> </p> </li> <li> <p>The maximum message size is 10 MB.</p> </li> <li> <p>Calls to the <code>SendTemplatedEmail</code> operation may only include one <code>Destination</code> parameter. A destination is a set of recipients who will receive the same version of the email. The <code>Destination</code> parameter can include up to 50 recipients, across the To:, CC: and BCC: fields.</p> </li> <li> <p>The <code>Destination</code> parameter must include at least one recipient email address. The recipient address can be a To: address, a CC: address, or a BCC: address. If a recipient email address is invalid (that is, it is not in the format <i>UserName@[SubDomain.]Domain.TopLevelDomain</i>), the entire message will be rejected, even if the message contains other recipients that are valid.</p> </li> </ul> <important> <p>If your call to the <code>SendTemplatedEmail</code> operation includes all of the required parameters, Amazon SES accepts it and returns a Message ID. However, if Amazon SES can\'t render the email because the template contains errors, it doesn\'t send the email. Additionally, because it already accepted the message, Amazon SES doesn\'t return a message stating that it was unable to send the email.</p> <p>For these reasons, we highly recommend that you set up Amazon SES to send you notifications when Rendering Failure events occur. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Sending Personalized Email Using the Amazon SES API</a> in the <i>Amazon Simple Email Service Developer Guide</i>.</p> </important>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('SendTemplatedEmail'), Version: v.literal('2010-12-01') })),
  getActionSetActiveReceiptRuleSet: oc
    .route({
      method: 'GET',
      path: '/#Action=SetActiveReceiptRuleSet',
      description:
        '<p>Sets the specified receipt rule set as the active receipt rule set.</p> <note> <p>To disable your email-receiving through Amazon SES completely, you can call this API with RuleSetName set to null.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        RuleSetName: v.optional(v.string()),
        Action: v.literal('SetActiveReceiptRuleSet'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionSetActiveReceiptRuleSet: oc
    .route({
      method: 'POST',
      path: '/#Action=SetActiveReceiptRuleSet',
      description:
        '<p>Sets the specified receipt rule set as the active receipt rule set.</p> <note> <p>To disable your email-receiving through Amazon SES completely, you can call this API with RuleSetName set to null.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('SetActiveReceiptRuleSet'), Version: v.literal('2010-12-01') }),
    ),
  getActionSetIdentityDkimEnabled: oc
    .route({
      method: 'GET',
      path: '/#Action=SetIdentityDkimEnabled',
      description:
        '<p>Enables or disables Easy DKIM signing of email sent from an identity. If Easy DKIM signing is enabled for a domain, then Amazon SES uses DKIM to sign all email that it sends from addresses on that domain. If Easy DKIM signing is enabled for an email address, then Amazon SES uses DKIM to sign all email it sends from that address.</p> <note> <p>For email addresses (for example, <code>user@example.com</code>), you can only enable DKIM signing if the corresponding domain (in this case, <code>example.com</code>) has been set up to use Easy DKIM.</p> </note> <p>You can enable DKIM signing for an identity at any time after you start the verification process for the identity, even if the verification process isn\'t complete. </p> <p>You can execute this operation no more than once per second.</p> <p>For more information about Easy DKIM signing, go to the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Identity: v.string(),
        DkimEnabled: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        Action: v.literal('SetIdentityDkimEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionSetIdentityDkimEnabled: oc
    .route({
      method: 'POST',
      path: '/#Action=SetIdentityDkimEnabled',
      description:
        '<p>Enables or disables Easy DKIM signing of email sent from an identity. If Easy DKIM signing is enabled for a domain, then Amazon SES uses DKIM to sign all email that it sends from addresses on that domain. If Easy DKIM signing is enabled for an email address, then Amazon SES uses DKIM to sign all email it sends from that address.</p> <note> <p>For email addresses (for example, <code>user@example.com</code>), you can only enable DKIM signing if the corresponding domain (in this case, <code>example.com</code>) has been set up to use Easy DKIM.</p> </note> <p>You can enable DKIM signing for an identity at any time after you start the verification process for the identity, even if the verification process isn\'t complete. </p> <p>You can execute this operation no more than once per second.</p> <p>For more information about Easy DKIM signing, go to the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('SetIdentityDkimEnabled'), Version: v.literal('2010-12-01') }),
    ),
  getActionSetIdentityFeedbackForwardingEnabled: oc
    .route({
      method: 'GET',
      path: '/#Action=SetIdentityFeedbackForwardingEnabled',
      description:
        '<p>Given an identity (an email address or a domain), enables or disables whether Amazon SES forwards bounce and complaint notifications as email. Feedback forwarding can only be disabled when Amazon Simple Notification Service (Amazon SNS) topics are specified for both bounces and complaints.</p> <note> <p>Feedback forwarding does not apply to delivery notifications. Delivery notifications are only available through Amazon SNS.</p> </note> <p>You can execute this operation no more than once per second.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Identity: v.string(),
        ForwardingEnabled: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        Action: v.literal('SetIdentityFeedbackForwardingEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionSetIdentityFeedbackForwardingEnabled: oc
    .route({
      method: 'POST',
      path: '/#Action=SetIdentityFeedbackForwardingEnabled',
      description:
        '<p>Given an identity (an email address or a domain), enables or disables whether Amazon SES forwards bounce and complaint notifications as email. Feedback forwarding can only be disabled when Amazon Simple Notification Service (Amazon SNS) topics are specified for both bounces and complaints.</p> <note> <p>Feedback forwarding does not apply to delivery notifications. Delivery notifications are only available through Amazon SNS.</p> </note> <p>You can execute this operation no more than once per second.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('SetIdentityFeedbackForwardingEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionSetIdentityHeadersInNotificationsEnabled: oc
    .route({
      method: 'GET',
      path: '/#Action=SetIdentityHeadersInNotificationsEnabled',
      description:
        '<p>Given an identity (an email address or a domain), sets whether Amazon SES includes the original email headers in the Amazon Simple Notification Service (Amazon SNS) notifications of a specified type.</p> <p>You can execute this operation no more than once per second.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Identity: v.string(),
        NotificationType: v.picklist(['Bounce', 'Complaint', 'Delivery']),
        Enabled: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        Action: v.literal('SetIdentityHeadersInNotificationsEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionSetIdentityHeadersInNotificationsEnabled: oc
    .route({
      method: 'POST',
      path: '/#Action=SetIdentityHeadersInNotificationsEnabled',
      description:
        '<p>Given an identity (an email address or a domain), sets whether Amazon SES includes the original email headers in the Amazon Simple Notification Service (Amazon SNS) notifications of a specified type.</p> <p>You can execute this operation no more than once per second.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('SetIdentityHeadersInNotificationsEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionSetIdentityMailFromDomain: oc
    .route({
      method: 'GET',
      path: '/#Action=SetIdentityMailFromDomain',
      description:
        '<p>Enables or disables the custom MAIL FROM domain setup for a verified identity (an email address or a domain).</p> <important> <p>To send emails using the specified MAIL FROM domain, you must add an MX record to your MAIL FROM domain\'s DNS settings. If you want your emails to pass Sender Policy Framework (SPF) checks, you must also add or update an SPF record. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mail-from-set.html">Amazon SES Developer Guide</a>.</p> </important> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Identity: v.string(),
        MailFromDomain: v.optional(v.string()),
        BehaviorOnMXFailure: v.optional(v.picklist(['UseDefaultValue', 'RejectMessage'])),
        Action: v.literal('SetIdentityMailFromDomain'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionSetIdentityMailFromDomain: oc
    .route({
      method: 'POST',
      path: '/#Action=SetIdentityMailFromDomain',
      description:
        '<p>Enables or disables the custom MAIL FROM domain setup for a verified identity (an email address or a domain).</p> <important> <p>To send emails using the specified MAIL FROM domain, you must add an MX record to your MAIL FROM domain\'s DNS settings. If you want your emails to pass Sender Policy Framework (SPF) checks, you must also add or update an SPF record. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mail-from-set.html">Amazon SES Developer Guide</a>.</p> </important> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('SetIdentityMailFromDomain'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionSetIdentityNotificationTopic: oc
    .route({
      method: 'GET',
      path: '/#Action=SetIdentityNotificationTopic',
      description:
        '<p>Sets an Amazon Simple Notification Service (Amazon SNS) topic to use when delivering notifications. When you use this operation, you specify a verified identity, such as an email address or domain. When you send an email that uses the chosen identity in the Source field, Amazon SES sends notifications to the topic you specified. You can send bounce, complaint, or delivery notifications (or any combination of the three) to the Amazon SNS topic that you specify.</p> <p>You can execute this operation no more than once per second.</p> <p>For more information about feedback notification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Identity: v.string(),
        NotificationType: v.picklist(['Bounce', 'Complaint', 'Delivery']),
        SnsTopic: v.optional(v.string()),
        Action: v.literal('SetIdentityNotificationTopic'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionSetIdentityNotificationTopic: oc
    .route({
      method: 'POST',
      path: '/#Action=SetIdentityNotificationTopic',
      description:
        '<p>Sets an Amazon Simple Notification Service (Amazon SNS) topic to use when delivering notifications. When you use this operation, you specify a verified identity, such as an email address or domain. When you send an email that uses the chosen identity in the Source field, Amazon SES sends notifications to the topic you specified. You can send bounce, complaint, or delivery notifications (or any combination of the three) to the Amazon SNS topic that you specify.</p> <p>You can execute this operation no more than once per second.</p> <p>For more information about feedback notification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('SetIdentityNotificationTopic'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionSetReceiptRulePosition: oc
    .route({
      method: 'GET',
      path: '/#Action=SetReceiptRulePosition',
      description:
        '<p>Sets the position of the specified receipt rule in the receipt rule set.</p> <p>For information about managing receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        RuleSetName: v.string(),
        RuleName: v.string(),
        After: v.optional(v.string()),
        Action: v.literal('SetReceiptRulePosition'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionSetReceiptRulePosition: oc
    .route({
      method: 'POST',
      path: '/#Action=SetReceiptRulePosition',
      description:
        '<p>Sets the position of the specified receipt rule in the receipt rule set.</p> <p>For information about managing receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('SetReceiptRulePosition'), Version: v.literal('2010-12-01') }),
    ),
  getActionTestRenderTemplate: oc
    .route({
      method: 'GET',
      path: '/#Action=TestRenderTemplate',
      description:
        '<p>Creates a preview of the MIME content of an email when provided with a template and a set of replacement data.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateName: v.string(),
        TemplateData: v.pipe(v.string(), v.maxCodePoints(262144)),
        Action: v.literal('TestRenderTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionTestRenderTemplate: oc
    .route({
      method: 'POST',
      path: '/#Action=TestRenderTemplate',
      description:
        '<p>Creates a preview of the MIME content of an email when provided with a template and a set of replacement data.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('TestRenderTemplate'), Version: v.literal('2010-12-01') })),
  getActionUpdateAccountSendingEnabled: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateAccountSendingEnabled',
      description:
        '<p>Enables or disables email sending across your entire Amazon SES account in the current AWS Region. You can use this operation in conjunction with Amazon CloudWatch alarms to temporarily pause email sending across your Amazon SES account in a given AWS Region when reputation metrics (such as your bounce or complaint rates) reach certain thresholds.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Enabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('UpdateAccountSendingEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionUpdateAccountSendingEnabled: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateAccountSendingEnabled',
      description:
        '<p>Enables or disables email sending across your entire Amazon SES account in the current AWS Region. You can use this operation in conjunction with Amazon CloudWatch alarms to temporarily pause email sending across your Amazon SES account in a given AWS Region when reputation metrics (such as your bounce or complaint rates) reach certain thresholds.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('UpdateAccountSendingEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionUpdateConfigurationSetEventDestination: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateConfigurationSetEventDestination',
      description:
        '<p>Updates the event destination of a configuration set. Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Monitoring Your Amazon SES Sending Activity</a> in the <i>Amazon SES Developer Guide.</i> </p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.string(),
        EventDestination: v.pipe(
          v.object({
            Name: v.intersect([
              EventDestinationNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The name of the event destination. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
                ),
              ),
            ]),
            Enabled: v.optional(
              v.intersect([
                EnabledSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Sets whether Amazon SES publishes events to this destination when you send an email with the associated configuration set. Set to <code>true</code> to enable publishing to this destination; set to <code>false</code> to prevent publishing to this destination. The default value is <code>false</code>.',
                  ),
                ),
              ]),
            ),
            MatchingEventTypes: v.intersect([
              EventTypesSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The type of email sending events to publish to the event destination.',
                ),
              ),
            ]),
            KinesisFirehoseDestination: v.optional(
              v.intersect([
                KinesisFirehoseDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.',
                  ),
                ),
              ]),
            ),
            CloudWatchDestination: v.optional(
              v.intersect([
                CloudWatchDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that contains the names, default values, and sources of the dimensions associated with an Amazon CloudWatch event destination.',
                  ),
                ),
              ]),
            ),
            SNSDestination: v.optional(
              v.intersect([
                SNSDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.',
                  ),
                ),
              ]),
            ),
          }),
          v.description(
            '<p>Contains information about the event destination that the specified email sending events will be published to.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
        Action: v.literal('UpdateConfigurationSetEventDestination'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionUpdateConfigurationSetEventDestination: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateConfigurationSetEventDestination',
      description:
        '<p>Updates the event destination of a configuration set. Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Monitoring Your Amazon SES Sending Activity</a> in the <i>Amazon SES Developer Guide.</i> </p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('UpdateConfigurationSetEventDestination'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionUpdateConfigurationSetReputationMetricsEnabled: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateConfigurationSetReputationMetricsEnabled',
      description:
        '<p>Enables or disables the publishing of reputation metrics for emails sent using a specific configuration set in a given AWS Region. Reputation metrics include bounce and complaint rates. These metrics are published to Amazon CloudWatch. By using CloudWatch, you can create alarms when bounce or complaint rates exceed certain thresholds.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.string(),
        Enabled: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        Action: v.literal('UpdateConfigurationSetReputationMetricsEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionUpdateConfigurationSetReputationMetricsEnabled: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateConfigurationSetReputationMetricsEnabled',
      description:
        '<p>Enables or disables the publishing of reputation metrics for emails sent using a specific configuration set in a given AWS Region. Reputation metrics include bounce and complaint rates. These metrics are published to Amazon CloudWatch. By using CloudWatch, you can create alarms when bounce or complaint rates exceed certain thresholds.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('UpdateConfigurationSetReputationMetricsEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionUpdateConfigurationSetSendingEnabled: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateConfigurationSetSendingEnabled',
      description:
        '<p>Enables or disables email sending for messages sent using a specific configuration set in a given AWS Region. You can use this operation in conjunction with Amazon CloudWatch alarms to temporarily pause email sending for a configuration set when the reputation metrics for that configuration set (such as your bounce on complaint rate) exceed certain thresholds.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.string(),
        Enabled: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        Action: v.literal('UpdateConfigurationSetSendingEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionUpdateConfigurationSetSendingEnabled: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateConfigurationSetSendingEnabled',
      description:
        '<p>Enables or disables email sending for messages sent using a specific configuration set in a given AWS Region. You can use this operation in conjunction with Amazon CloudWatch alarms to temporarily pause email sending for a configuration set when the reputation metrics for that configuration set (such as your bounce on complaint rate) exceed certain thresholds.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('UpdateConfigurationSetSendingEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionUpdateConfigurationSetTrackingOptions: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateConfigurationSetTrackingOptions',
      description:
        '<p>Modifies an association between a configuration set and a custom domain for open and click event tracking. </p> <p>By default, images and links used for tracking open and click events are hosted on domains operated by Amazon SES. You can configure a subdomain of your own to handle these events. For information about using custom domains, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Amazon SES Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ConfigurationSetName: v.string(),
        TrackingOptions: v.pipe(
          v.partial(
            v.object({
              CustomRedirectDomain: v.intersect([
                CustomRedirectDomainSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The custom subdomain that will be used to redirect email recipients to the Amazon SES event tracking domain.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>A domain that is used to redirect email recipients to an Amazon SES-operated domain. This domain captures open and click events generated by Amazon SES emails.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Configuring Custom Domains to Handle Open and Click Tracking</a> in the <i>Amazon SES Developer Guide</i>.</p>',
          ),
        ),
        Action: v.literal('UpdateConfigurationSetTrackingOptions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionUpdateConfigurationSetTrackingOptions: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateConfigurationSetTrackingOptions',
      description:
        '<p>Modifies an association between a configuration set and a custom domain for open and click event tracking. </p> <p>By default, images and links used for tracking open and click events are hosted on domains operated by Amazon SES. You can configure a subdomain of your own to handle these events. For information about using custom domains, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Amazon SES Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('UpdateConfigurationSetTrackingOptions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionUpdateCustomVerificationEmailTemplate: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateCustomVerificationEmailTemplate',
      description:
        '<p>Updates an existing custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateName: v.string(),
        FromEmailAddress: v.optional(v.string()),
        TemplateSubject: v.optional(v.string()),
        TemplateContent: v.optional(v.string()),
        SuccessRedirectionURL: v.optional(v.string()),
        FailureRedirectionURL: v.optional(v.string()),
        Action: v.literal('UpdateCustomVerificationEmailTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionUpdateCustomVerificationEmailTemplate: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateCustomVerificationEmailTemplate',
      description:
        '<p>Updates an existing custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('UpdateCustomVerificationEmailTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionUpdateReceiptRule: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateReceiptRule',
      description:
        '<p>Updates a receipt rule.</p> <p>For information about managing receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        RuleSetName: v.string(),
        Rule: v.pipe(
          v.object({
            Name: v.intersect([
              ReceiptRuleNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The name of the receipt rule. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
                ),
              ),
            ]),
            Enabled: v.optional(
              v.intersect([
                EnabledSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'If <code>true</code>, the receipt rule is active. The default value is <code>false</code>.',
                  ),
                ),
              ]),
            ),
            TlsPolicy: v.optional(
              v.intersect([
                TlsPolicySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies whether Amazon SES should require that incoming email is delivered over a connection encrypted with Transport Layer Security (TLS). If this parameter is set to <code>Require</code>, Amazon SES will bounce emails that are not received over TLS. The default is <code>Optional</code>.',
                  ),
                ),
              ]),
            ),
            Recipients: v.optional(
              v.intersect([
                RecipientsListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The recipient domains and email addresses that the receipt rule applies to. If this field is not specified, this rule will match all recipients under all verified domains.',
                  ),
                ),
              ]),
            ),
            Actions: v.optional(
              v.intersect([
                ReceiptActionsListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An ordered list of actions to perform on messages that match at least one of the recipient email addresses or domains specified in the receipt rule.',
                  ),
                ),
              ]),
            ),
            ScanEnabled: v.optional(
              v.intersect([
                EnabledSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'If <code>true</code>, then messages that this receipt rule applies to are scanned for spam and viruses. The default value is <code>false</code>.',
                  ),
                ),
              ]),
            ),
          }),
          v.description(
            '<p>Receipt rules enable you to specify which actions Amazon SES should take when it receives mail on behalf of one or more email addresses or domains that you own.</p> <p>Each receipt rule defines a set of email addresses or domains that it applies to. If the email addresses or domains match at least one recipient address of the message, Amazon SES executes all of the receipt rule\'s actions on the message.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
        Action: v.literal('UpdateReceiptRule'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionUpdateReceiptRule: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateReceiptRule',
      description:
        '<p>Updates a receipt rule.</p> <p>For information about managing receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('UpdateReceiptRule'), Version: v.literal('2010-12-01') })),
  getActionUpdateTemplate: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateTemplate',
      description:
        '<p>Updates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Template: v.pipe(
          v.object({
            TemplateName: v.intersect([
              TemplateNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
                ),
              ),
            ]),
            SubjectPart: v.optional(
              v.intersect([
                SubjectPartSchema,
                v.pipe(v.any(), v.description('The subject line of the email.')),
              ]),
            ),
            TextPart: v.optional(
              v.intersect([
                TextPartSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The email body that will be visible to recipients whose email clients do not display HTML.',
                  ),
                ),
              ]),
            ),
            HtmlPart: v.optional(
              v.intersect([
                HtmlPartSchema,
                v.pipe(v.any(), v.description('The HTML body of the email.')),
              ]),
            ),
          }),
          v.description(
            'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
          ),
        ),
        Action: v.literal('UpdateTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionUpdateTemplate: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateTemplate',
      description:
        '<p>Updates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('UpdateTemplate'), Version: v.literal('2010-12-01') })),
  getActionVerifyDomainDkim: oc
    .route({
      method: 'GET',
      path: '/#Action=VerifyDomainDkim',
      description:
        "<p>Returns a set of DKIM tokens for a domain identity.</p> <important> <p>When you execute the <code>VerifyDomainDkim</code> operation, the domain that you specify is added to the list of identities that are associated with your account. This is true even if you haven't already associated the domain with your account by using the <code>VerifyDomainIdentity</code> operation. However, you can't send email from the domain until you either successfully <a href=\"https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-domains.html\">verify it</a> or you successfully <a href=\"https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html\">set up DKIM for it</a>.</p> </important> <p>You use the tokens that are generated by this operation to create CNAME records. When Amazon SES detects that you've added these records to the DNS configuration for a domain, you can start sending email from that domain. You can start sending email even if you haven't added the TXT record provided by the VerifyDomainIdentity operation to the DNS configuration for your domain. All email that you send from the domain is authenticated using DKIM.</p> <p>To create the CNAME records for DKIM authentication, use the following values:</p> <ul> <li> <p> <b>Name</b>: <i>token</i>._domainkey.<i>example.com</i> </p> </li> <li> <p> <b>Type</b>: CNAME</p> </li> <li> <p> <b>Value</b>: <i>token</i>.dkim.amazonses.com</p> </li> </ul> <p>In the preceding example, replace <i>token</i> with one of the tokens that are generated when you execute this operation. Replace <i>example.com</i> with your domain. Repeat this process for each token that's generated by this operation.</p> <p>You can execute this operation no more than once per second.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        Domain: v.string(),
        Action: v.literal('VerifyDomainDkim'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionVerifyDomainDkim: oc
    .route({
      method: 'POST',
      path: '/#Action=VerifyDomainDkim',
      description:
        "<p>Returns a set of DKIM tokens for a domain identity.</p> <important> <p>When you execute the <code>VerifyDomainDkim</code> operation, the domain that you specify is added to the list of identities that are associated with your account. This is true even if you haven't already associated the domain with your account by using the <code>VerifyDomainIdentity</code> operation. However, you can't send email from the domain until you either successfully <a href=\"https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-domains.html\">verify it</a> or you successfully <a href=\"https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html\">set up DKIM for it</a>.</p> </important> <p>You use the tokens that are generated by this operation to create CNAME records. When Amazon SES detects that you've added these records to the DNS configuration for a domain, you can start sending email from that domain. You can start sending email even if you haven't added the TXT record provided by the VerifyDomainIdentity operation to the DNS configuration for your domain. All email that you send from the domain is authenticated using DKIM.</p> <p>To create the CNAME records for DKIM authentication, use the following values:</p> <ul> <li> <p> <b>Name</b>: <i>token</i>._domainkey.<i>example.com</i> </p> </li> <li> <p> <b>Type</b>: CNAME</p> </li> <li> <p> <b>Value</b>: <i>token</i>.dkim.amazonses.com</p> </li> </ul> <p>In the preceding example, replace <i>token</i> with one of the tokens that are generated when you execute this operation. Replace <i>example.com</i> with your domain. Repeat this process for each token that's generated by this operation.</p> <p>You can execute this operation no more than once per second.</p>",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('VerifyDomainDkim'), Version: v.literal('2010-12-01') })),
  getActionVerifyDomainIdentity: oc
    .route({
      method: 'GET',
      path: '/#Action=VerifyDomainIdentity',
      description:
        '<p>Adds a domain to the list of identities for your Amazon SES account in the current AWS Region and attempts to verify it. For more information about verifying domains, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Verifying Email Addresses and Domains</a> in the <i>Amazon SES Developer Guide.</i> </p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Domain: v.string(),
        Action: v.literal('VerifyDomainIdentity'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionVerifyDomainIdentity: oc
    .route({
      method: 'POST',
      path: '/#Action=VerifyDomainIdentity',
      description:
        '<p>Adds a domain to the list of identities for your Amazon SES account in the current AWS Region and attempts to verify it. For more information about verifying domains, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Verifying Email Addresses and Domains</a> in the <i>Amazon SES Developer Guide.</i> </p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('VerifyDomainIdentity'), Version: v.literal('2010-12-01') }),
    ),
  getActionVerifyEmailAddress: oc
    .route({
      method: 'GET',
      path: '/#Action=VerifyEmailAddress',
      description:
        'Deprecated. Use the <code>VerifyEmailIdentity</code> operation to verify a new email address.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EmailAddress: v.string(),
        Action: v.literal('VerifyEmailAddress'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionVerifyEmailAddress: oc
    .route({
      method: 'POST',
      path: '/#Action=VerifyEmailAddress',
      description:
        'Deprecated. Use the <code>VerifyEmailIdentity</code> operation to verify a new email address.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('VerifyEmailAddress'), Version: v.literal('2010-12-01') })),
  getActionVerifyEmailIdentity: oc
    .route({
      method: 'GET',
      path: '/#Action=VerifyEmailIdentity',
      description:
        '<p>Adds an email address to the list of identities for your Amazon SES account in the current AWS region and attempts to verify it. As a result of executing this operation, a verification email is sent to the specified address.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EmailAddress: v.string(),
        Action: v.literal('VerifyEmailIdentity'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionVerifyEmailIdentity: oc
    .route({
      method: 'POST',
      path: '/#Action=VerifyEmailIdentity',
      description:
        '<p>Adds an email address to the list of identities for your Amazon SES account in the current AWS region and attempts to verify it. As a result of executing this operation, a verification email is sent to the specified address.</p> <p>You can execute this operation no more than once per second.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('VerifyEmailIdentity'), Version: v.literal('2010-12-01') }),
    ),
}

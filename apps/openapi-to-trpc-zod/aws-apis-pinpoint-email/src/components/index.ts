import * as z from 'zod'

export const CreateConfigurationSetResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type CreateConfigurationSetResponseSchema = z.infer<
  typeof CreateConfigurationSetResponseSchema
>

export const CustomRedirectDomainSchema = z
  .string()
  .meta({ description: 'The domain that you want to use for tracking open and click events.' })

export type CustomRedirectDomainSchema = z.infer<typeof CustomRedirectDomainSchema>

export const TlsPolicySchema = z
  .enum(['REQUIRE', 'OPTIONAL'])
  .meta({
    description:
      "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
  })

export type TlsPolicySchema = z.infer<typeof TlsPolicySchema>

export const PoolNameSchema = z.string().meta({ description: 'The name of a dedicated IP pool.' })

export type PoolNameSchema = z.infer<typeof PoolNameSchema>

export const EnabledSchema = z.boolean()

export type EnabledSchema = z.infer<typeof EnabledSchema>

export const LastFreshStartSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
  })

export type LastFreshStartSchema = z.infer<typeof LastFreshStartSchema>

export const TagKeySchema = z.string()

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string()

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'One part of a key-value pair that defines a tag. The maximum length of a tag key is 128 characters. The minimum length is 1 character.',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            'The optional part of a key-value pair that defines a tag. The maximum length of a tag value is 256 characters. The minimum length is 0 characters. If you don’t want a resource to have a specific tag value, don’t specify a value for this parameter. Amazon Pinpoint will set the value to an empty string.',
        }),
    ),
  })
  .meta({
    description:
      "<p>An object that defines the tags that are associated with a resource. A <i>tag</i> is a label that you optionally define and associate with a resource in Amazon Pinpoint. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria. A resource can have as many as 50 tags.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for a more specific tag value. A tag value acts as a descriptor within a tag key. A tag key can contain as many as 128 characters. A tag value can contain as many as 256 characters. The characters can be Unicode letters, digits, white space, or one of the following symbols: _ . : / = + -. The following additional restrictions apply to tags:</p> <ul> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>For each associated resource, each tag key must be unique and it can have only one value.</p> </li> <li> <p>The <code>aws:</code> prefix is reserved for use by AWS; you can’t use it in any tag keys or values that you define. In addition, you can't edit or remove tag keys or values that use this prefix. Tags that use this prefix don’t count against the limit of 50 tags per resource.</p> </li> <li> <p>You can associate tags with public or shared resources, but the tags are available only for your AWS account, not any other accounts that share the resource. In addition, the tags are available only for resources that are located in the specified AWS Region for your AWS account.</p> </li> </ul>",
  })

export type TagSchema = z.infer<typeof TagSchema>

export const AlreadyExistsExceptionSchema = z.any()

export type AlreadyExistsExceptionSchema = z.infer<typeof AlreadyExistsExceptionSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundExceptionSchema = z.infer<typeof NotFoundExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsExceptionSchema = z.infer<typeof TooManyRequestsExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededExceptionSchema = z.infer<typeof LimitExceededExceptionSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestExceptionSchema = z.infer<typeof BadRequestExceptionSchema>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationExceptionSchema = z.infer<
  typeof ConcurrentModificationExceptionSchema
>

export const CreateConfigurationSetEventDestinationResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type CreateConfigurationSetEventDestinationResponseSchema = z.infer<
  typeof CreateConfigurationSetEventDestinationResponseSchema
>

export const EventTypeSchema = z
  .enum(['SEND', 'REJECT', 'BOUNCE', 'COMPLAINT', 'DELIVERY', 'OPEN', 'CLICK', 'RENDERING_FAILURE'])
  .meta({
    description:
      'An email sending event type. For example, email sends, opens, and bounces are all email events.',
  })

export type EventTypeSchema = z.infer<typeof EventTypeSchema>

export const EventTypesSchema = z.array(EventTypeSchema)

export type EventTypesSchema = z.infer<typeof EventTypesSchema>

export const AmazonResourceNameSchema = z.string()

export type AmazonResourceNameSchema = z.infer<typeof AmazonResourceNameSchema>

export const KinesisFirehoseDestinationSchema = z
  .object({
    IamRoleArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that Amazon Pinpoint uses when sending email events to the Amazon Kinesis Data Firehose stream.',
        }),
    ),
    DeliveryStreamArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Kinesis Data Firehose stream that Amazon Pinpoint sends email events to.',
        }),
    ),
  })
  .meta({
    description:
      'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
  })

export type KinesisFirehoseDestinationSchema = z.infer<typeof KinesisFirehoseDestinationSchema>

export const DimensionNameSchema = z
  .string()
  .meta({
    description:
      '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
  })

export type DimensionNameSchema = z.infer<typeof DimensionNameSchema>

export const DimensionValueSourceSchema = z
  .enum(['MESSAGE_TAG', 'EMAIL_HEADER', 'LINK_TAG'])
  .meta({
    description:
      'The location where Amazon Pinpoint finds the value of a dimension to publish to Amazon CloudWatch. If you want Amazon Pinpoint to use the message tags that you specify using an X-SES-MESSAGE-TAGS header or a parameter to the SendEmail/SendRawEmail API, choose <code>messageTag</code>. If you want Amazon Pinpoint to use your own email headers, choose <code>emailHeader</code>. If you want Amazon Pinpoint to use link tags, choose <code>linkTags</code>.',
  })

export type DimensionValueSourceSchema = z.infer<typeof DimensionValueSourceSchema>

export const DefaultDimensionValueSchema = z
  .string()
  .meta({
    description:
      "<p>The default value of the dimension that is published to Amazon CloudWatch if you don't provide the value of the dimension when you send an email. This value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>",
  })

export type DefaultDimensionValueSchema = z.infer<typeof DefaultDimensionValueSchema>

export const CloudWatchDimensionConfigurationSchema = z
  .object({
    DimensionName: z.intersection(
      DimensionNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
        }),
    ),
    DimensionValueSource: z.intersection(
      DimensionValueSourceSchema,
      z
        .any()
        .meta({
          description:
            'The location where Amazon Pinpoint finds the value of a dimension to publish to Amazon CloudWatch. If you want Amazon Pinpoint to use the message tags that you specify using an X-SES-MESSAGE-TAGS header or a parameter to the SendEmail/SendRawEmail API, choose <code>messageTag</code>. If you want Amazon Pinpoint to use your own email headers, choose <code>emailHeader</code>. If you want Amazon Pinpoint to use link tags, choose <code>linkTags</code>.',
        }),
    ),
    DefaultDimensionValue: z.intersection(
      DefaultDimensionValueSchema,
      z
        .any()
        .meta({
          description:
            "<p>The default value of the dimension that is published to Amazon CloudWatch if you don't provide the value of the dimension when you send an email. This value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>",
        }),
    ),
  })
  .meta({
    description:
      'An object that defines the dimension configuration to use when you send Amazon Pinpoint email events to Amazon CloudWatch.',
  })

export type CloudWatchDimensionConfigurationSchema = z.infer<
  typeof CloudWatchDimensionConfigurationSchema
>

export const CloudWatchDimensionConfigurationsSchema = z.array(
  CloudWatchDimensionConfigurationSchema,
)

export type CloudWatchDimensionConfigurationsSchema = z.infer<
  typeof CloudWatchDimensionConfigurationsSchema
>

export const CloudWatchDestinationSchema = z
  .object({
    DimensionConfigurations: z.intersection(
      CloudWatchDimensionConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that define the dimensions to use when you send email events to Amazon CloudWatch.',
        }),
    ),
  })
  .meta({
    description:
      'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
  })

export type CloudWatchDestinationSchema = z.infer<typeof CloudWatchDestinationSchema>

export const SnsDestinationSchema = z
  .object({
    TopicArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon SNS topic that you want to publish email events to. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
        }),
    ),
  })
  .meta({
    description:
      'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
  })

export type SnsDestinationSchema = z.infer<typeof SnsDestinationSchema>

export const PinpointDestinationSchema = z
  .object({
    ApplicationArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon Pinpoint project that you want to send email events to.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that defines a Amazon Pinpoint destination for email events. You can use Amazon Pinpoint events to create attributes in Amazon Pinpoint projects. You can use these attributes to create segments for your campaigns.',
  })

export type PinpointDestinationSchema = z.infer<typeof PinpointDestinationSchema>

export const CreateDedicatedIpPoolResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type CreateDedicatedIpPoolResponseSchema = z.infer<
  typeof CreateDedicatedIpPoolResponseSchema
>

export const ReportIdSchema = z
  .string()
  .meta({ description: 'A unique string that identifies a Deliverability dashboard report.' })

export type ReportIdSchema = z.infer<typeof ReportIdSchema>

export const DeliverabilityTestStatusSchema = z
  .enum(['IN_PROGRESS', 'COMPLETED'])
  .meta({
    description:
      'The status of a predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
  })

export type DeliverabilityTestStatusSchema = z.infer<typeof DeliverabilityTestStatusSchema>

export const CreateDeliverabilityTestReportResponseSchema = z
  .object({
    ReportId: z.intersection(
      ReportIdSchema,
      z
        .any()
        .meta({
          description: 'A unique string that identifies the predictive inbox placement test.',
        }),
    ),
    DeliverabilityTestStatus: z.intersection(
      DeliverabilityTestStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> to view the results of the test.',
        }),
    ),
  })
  .meta({ description: 'Information about the predictive inbox placement test that you created.' })

export type CreateDeliverabilityTestReportResponseSchema = z.infer<
  typeof CreateDeliverabilityTestReportResponseSchema
>

export const MessageDataSchema = z.string()

export type MessageDataSchema = z.infer<typeof MessageDataSchema>

export const CharsetSchema = z.string()

export type CharsetSchema = z.infer<typeof CharsetSchema>

export const ContentSchema = z
  .object({
    Data: z.intersection(
      MessageDataSchema,
      z.any().meta({ description: 'The content of the message itself.' }),
    ),
    Charset: z
      .intersection(
        CharsetSchema,
        z
          .any()
          .meta({
            description:
              'The character set for the content. Because of the constraints of the SMTP protocol, Amazon Pinpoint uses 7-bit ASCII by default. If the text includes characters outside of the ASCII range, you have to specify a character set. For example, you could specify <code>UTF-8</code>, <code>ISO-8859-1</code>, or <code>Shift_JIS</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents the content of the email, and optionally a character set specification.',
  })

export type ContentSchema = z.infer<typeof ContentSchema>

export const BodySchema = z
  .object({
    Text: z
      .intersection(
        ContentSchema,
        z
          .any()
          .meta({
            description:
              "An object that represents the version of the message that is displayed in email clients that don't support HTML, or clients where the recipient has disabled HTML rendering.",
          }),
      )
      .exactOptional(),
    Html: z
      .intersection(
        ContentSchema,
        z
          .any()
          .meta({
            description:
              'An object that represents the version of the message that is displayed in email clients that support HTML. HTML messages can include formatted text, hyperlinks, images, and more. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the body of the email message.' })

export type BodySchema = z.infer<typeof BodySchema>

export const MessageSchema = z
  .object({
    Subject: z.intersection(
      ContentSchema,
      z
        .any()
        .meta({
          description:
            'The subject line of the email. The subject line can only contain 7-bit ASCII characters. However, you can specify non-ASCII characters in the subject line by using encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>.',
        }),
    ),
    Body: z.intersection(
      BodySchema,
      z
        .any()
        .meta({
          description:
            'The body of the message. You can specify an HTML version of the message, a text-only version of the message, or both.',
        }),
    ),
  })
  .meta({
    description:
      "Represents the email message that you're sending. The <code>Message</code> object consists of a subject line and a message body.",
  })

export type MessageSchema = z.infer<typeof MessageSchema>

export const RawMessageDataSchema = z
  .string()
  .meta({
    description:
      '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be in a file format that Amazon Pinpoint supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
  })

export type RawMessageDataSchema = z.infer<typeof RawMessageDataSchema>

export const RawMessageSchema = z
  .object({
    Data: z.intersection(
      RawMessageDataSchema,
      z
        .any()
        .meta({
          description:
            '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be in a file format that Amazon Pinpoint supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'The raw email message.' })

export type RawMessageSchema = z.infer<typeof RawMessageSchema>

export const TemplateArnSchema = z.string()

export type TemplateArnSchema = z.infer<typeof TemplateArnSchema>

export const TemplateDataSchema = z.string().max(262144)

export type TemplateDataSchema = z.infer<typeof TemplateDataSchema>

export const TemplateSchema = z.object({
  TemplateArn: z
    .intersection(
      TemplateArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the template.' }),
    )
    .exactOptional(),
  TemplateData: z
    .intersection(
      TemplateDataSchema,
      z
        .any()
        .meta({
          description:
            'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
        }),
    )
    .exactOptional(),
})

export type TemplateSchema = z.infer<typeof TemplateSchema>

export const AccountSuspendedExceptionSchema = z.any()

export type AccountSuspendedExceptionSchema = z.infer<typeof AccountSuspendedExceptionSchema>

export const SendingPausedExceptionSchema = z.any()

export type SendingPausedExceptionSchema = z.infer<typeof SendingPausedExceptionSchema>

export const MessageRejectedSchema = z.any()

export type MessageRejectedSchema = z.infer<typeof MessageRejectedSchema>

export const MailFromDomainNotVerifiedExceptionSchema = z.any()

export type MailFromDomainNotVerifiedExceptionSchema = z.infer<
  typeof MailFromDomainNotVerifiedExceptionSchema
>

export const IdentityTypeSchema = z
  .enum(['EMAIL_ADDRESS', 'DOMAIN', 'MANAGED_DOMAIN'])
  .meta({
    description:
      '<p>The email identity type. The identity type can be one of the following:</p> <ul> <li> <p> <code>EMAIL_ADDRESS</code> – The identity is an email address.</p> </li> <li> <p> <code>DOMAIN</code> – The identity is a domain.</p> </li> </ul>',
  })

export type IdentityTypeSchema = z.infer<typeof IdentityTypeSchema>

export const DkimStatusSchema = z
  .enum(['PENDING', 'SUCCESS', 'FAILED', 'TEMPORARY_FAILURE', 'NOT_STARTED'])
  .meta({
    description:
      "<p>The DKIM authentication status of the identity. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The DKIM verification process was initiated, and Amazon Pinpoint is still waiting for the required CNAME records to appear in the DNS configuration for the domain.</p> </li> <li> <p> <code>SUCCESS</code> – The DKIM authentication process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The DKIM authentication process failed. This can happen when Amazon Pinpoint fails to find the required CNAME records in the DNS configuration of the domain.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon Pinpoint from determining the DKIM authentication status of the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – The DKIM verification process hasn't been initiated for the domain.</p> </li> </ul>",
  })

export type DkimStatusSchema = z.infer<typeof DkimStatusSchema>

export const DnsTokenSchema = z.string()

export type DnsTokenSchema = z.infer<typeof DnsTokenSchema>

export const DnsTokenListSchema = z.array(DnsTokenSchema)

export type DnsTokenListSchema = z.infer<typeof DnsTokenListSchema>

export const DkimAttributesSchema = z
  .object({
    SigningEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              "If the value is <code>true</code>, then the messages that Amazon Pinpoint sends from the identity are DKIM-signed. If the value is <code>false</code>, then the messages that Amazon Pinpoint sends from the identity aren't DKIM-signed.",
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DkimStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>Describes whether or not Amazon Pinpoint has successfully located the DKIM records in the DNS records for the domain. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – Amazon Pinpoint hasn't yet located the DKIM records in the DNS configuration for the domain, but will continue to attempt to locate them.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon Pinpoint located the DKIM records in the DNS configuration for the domain and determined that they're correct. Amazon Pinpoint can now send DKIM-signed email from the identity.</p> </li> <li> <p> <code>FAILED</code> – Amazon Pinpoint was unable to locate the DKIM records in the DNS settings for the domain, and won't continue to search for them.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon Pinpoint from determining the DKIM status for the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – Amazon Pinpoint hasn't yet started searching for the DKIM records in the DKIM records for the domain.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Tokens: z
      .intersection(
        DnsTokenListSchema,
        z
          .any()
          .meta({
            description:
              'A set of unique strings that you use to create a set of CNAME records that you add to the DNS configuration for your domain. When Amazon Pinpoint detects these records in the DNS configuration for your domain, the DKIM authentication process is complete. Amazon Pinpoint usually detects these records within about 72 hours of adding them to the DNS configuration for your domain.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about the DKIM configuration for an email identity.',
  })

export type DkimAttributesSchema = z.infer<typeof DkimAttributesSchema>

export const CreateEmailIdentityResponseSchema = z
  .object({
    IdentityType: z
      .intersection(IdentityTypeSchema, z.any().meta({ description: 'The email identity type.' }))
      .exactOptional(),
    VerifiedForSendingStatus: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether or not the identity is verified. In Amazon Pinpoint, you can only send email from verified email addresses or domains. For more information about verifying identities, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-email-manage-verify.html">Amazon Pinpoint User Guide</a>.',
          }),
      )
      .exactOptional(),
    DkimAttributes: z
      .intersection(
        DkimAttributesSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information about the DKIM attributes for the identity. This object includes the tokens that you use to create the CNAME records that are required to complete the DKIM verification process.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>If the email identity is a domain, this object contains tokens that you can use to create a set of CNAME records. To sucessfully verify your domain, you have to add these records to the DNS configuration for your domain.</p> <p>If the email identity is an email address, this object is empty. </p>',
  })

export type CreateEmailIdentityResponseSchema = z.infer<typeof CreateEmailIdentityResponseSchema>

export const DeleteConfigurationSetResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type DeleteConfigurationSetResponseSchema = z.infer<
  typeof DeleteConfigurationSetResponseSchema
>

export const DeleteConfigurationSetEventDestinationResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type DeleteConfigurationSetEventDestinationResponseSchema = z.infer<
  typeof DeleteConfigurationSetEventDestinationResponseSchema
>

export const DeleteDedicatedIpPoolResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type DeleteDedicatedIpPoolResponseSchema = z.infer<
  typeof DeleteDedicatedIpPoolResponseSchema
>

export const DeleteEmailIdentityResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type DeleteEmailIdentityResponseSchema = z.infer<typeof DeleteEmailIdentityResponseSchema>

export const Max24HourSendSchema = z.number()

export type Max24HourSendSchema = z.infer<typeof Max24HourSendSchema>

export const MaxSendRateSchema = z.number()

export type MaxSendRateSchema = z.infer<typeof MaxSendRateSchema>

export const SentLast24HoursSchema = z.number()

export type SentLast24HoursSchema = z.infer<typeof SentLast24HoursSchema>

export const SendQuotaSchema = z
  .object({
    Max24HourSend: z
      .intersection(
        Max24HourSendSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of emails that you can send in the current AWS Region over a 24-hour period. This value is also called your <i>sending quota</i>.',
          }),
      )
      .exactOptional(),
    MaxSendRate: z
      .intersection(
        MaxSendRateSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of emails that you can send per second in the current AWS Region. This value is also called your <i>maximum sending rate</i> or your <i>maximum TPS (transactions per second) rate</i>.',
          }),
      )
      .exactOptional(),
    SentLast24Hours: z
      .intersection(
        SentLast24HoursSchema,
        z
          .any()
          .meta({
            description:
              'The number of emails sent from your Amazon Pinpoint account in the current AWS Region over the past 24 hours.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about the per-day and per-second sending limits for your Amazon Pinpoint account in the current AWS Region.',
  })

export type SendQuotaSchema = z.infer<typeof SendQuotaSchema>

export const GeneralEnforcementStatusSchema = z.string()

export type GeneralEnforcementStatusSchema = z.infer<typeof GeneralEnforcementStatusSchema>

export const GetAccountResponseSchema = z
  .object({
    SendQuota: z
      .intersection(
        SendQuotaSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information about the per-day and per-second sending limits for your Amazon Pinpoint account in the current AWS Region.',
          }),
      )
      .exactOptional(),
    SendingEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether or not email sending is enabled for your Amazon Pinpoint account in the current AWS Region.',
          }),
      )
      .exactOptional(),
    DedicatedIpAutoWarmupEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether or not the automatic warm-up feature is enabled for dedicated IP addresses that are associated with your account.',
          }),
      )
      .exactOptional(),
    EnforcementStatus: z
      .intersection(
        GeneralEnforcementStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The reputation status of your Amazon Pinpoint account. The status can be one of the following:</p> <ul> <li> <p> <code>HEALTHY</code> – There are no reputation-related issues that currently impact your account.</p> </li> <li> <p> <code>PROBATION</code> – We've identified some issues with your Amazon Pinpoint account. We're placing your account under review while you work on correcting these issues.</p> </li> <li> <p> <code>SHUTDOWN</code> – Your account's ability to send email is currently paused because of an issue with the email sent from your account. When you correct the issue, you can contact us and request that your account's ability to send email is resumed.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    ProductionAccessEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether or not your account has production access in the current AWS Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of details about the email-sending capabilities of your Amazon Pinpoint account in the current AWS Region.',
  })

export type GetAccountResponseSchema = z.infer<typeof GetAccountResponseSchema>

export const RblNameSchema = z
  .string()
  .meta({ description: 'The name of a blacklist that an IP address was found on.' })

export type RblNameSchema = z.infer<typeof RblNameSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const BlacklistingDescriptionSchema = z
  .string()
  .meta({ description: 'A description of the blacklisting event.' })

export type BlacklistingDescriptionSchema = z.infer<typeof BlacklistingDescriptionSchema>

export const BlacklistEntrySchema = z
  .object({
    RblName: z
      .intersection(
        RblNameSchema,
        z.any().meta({ description: 'The name of the blacklist that the IP address appears on.' }),
      )
      .exactOptional(),
    ListingTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time when the blacklisting event occurred, shown in Unix time format.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        BlacklistingDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Additional information about the blacklisting event, as provided by the blacklist maintainer.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about a blacklisting event that impacts one of the dedicated IP addresses that is associated with your account.',
  })

export type BlacklistEntrySchema = z.infer<typeof BlacklistEntrySchema>

export const BlacklistEntriesSchema = z.array(BlacklistEntrySchema)

export type BlacklistEntriesSchema = z.infer<typeof BlacklistEntriesSchema>

export const BlacklistReportSchema = z.record(z.string(), BlacklistEntriesSchema)

export type BlacklistReportSchema = z.infer<typeof BlacklistReportSchema>

export const GetBlacklistReportsResponseSchema = z
  .object({
    BlacklistReport: z.intersection(
      BlacklistReportSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains information about a blacklist that one of your dedicated IP addresses appears on.',
        }),
    ),
  })
  .meta({ description: 'An object that contains information about blacklist events.' })

export type GetBlacklistReportsResponseSchema = z.infer<typeof GetBlacklistReportsResponseSchema>

export const BlacklistItemNameSchema = z
  .string()
  .meta({ description: 'An IP address that you want to obtain blacklist information for.' })

export type BlacklistItemNameSchema = z.infer<typeof BlacklistItemNameSchema>

export const ConfigurationSetNameSchema = z
  .string()
  .meta({
    description:
      '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
  })

export type ConfigurationSetNameSchema = z.infer<typeof ConfigurationSetNameSchema>

export const TrackingOptionsSchema = z
  .object({
    CustomRedirectDomain: z.intersection(
      CustomRedirectDomainSchema,
      z
        .any()
        .meta({
          description: 'The domain that you want to use for tracking open and click events.',
        }),
    ),
  })
  .meta({
    description:
      "<p>An object that defines the tracking options for a configuration set. When you use Amazon Pinpoint to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by AWS. You can optionally configure Amazon Pinpoint to use a domain that you operate for these images and links.</p>",
  })

export type TrackingOptionsSchema = z.infer<typeof TrackingOptionsSchema>

export const DeliveryOptionsSchema = z
  .object({
    TlsPolicy: z
      .intersection(
        TlsPolicySchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
          }),
      )
      .exactOptional(),
    SendingPoolName: z
      .intersection(
        PoolNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the dedicated IP pool that you want to associate with the configuration set.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Used to associate a configuration set with a dedicated IP pool.' })

export type DeliveryOptionsSchema = z.infer<typeof DeliveryOptionsSchema>

export const ReputationOptionsSchema = z
  .object({
    ReputationMetricsEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
          }),
      )
      .exactOptional(),
    LastFreshStart: z
      .intersection(
        LastFreshStartSchema,
        z
          .any()
          .meta({
            description:
              'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current AWS Region. ',
  })

export type ReputationOptionsSchema = z.infer<typeof ReputationOptionsSchema>

export const SendingOptionsSchema = z
  .object({
    SendingEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Used to enable or disable email sending for messages that use this configuration set in the current AWS Region.',
  })

export type SendingOptionsSchema = z.infer<typeof SendingOptionsSchema>

export const TagListSchema = z.array(TagSchema)

export type TagListSchema = z.infer<typeof TagListSchema>

export const GetConfigurationSetResponseSchema = z
  .object({
    ConfigurationSetName: z
      .intersection(
        ConfigurationSetNameSchema,
        z.any().meta({ description: 'The name of the configuration set.' }),
      )
      .exactOptional(),
    TrackingOptions: z
      .intersection(
        TrackingOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines the open and click tracking options for emails that you send using the configuration set.',
          }),
      )
      .exactOptional(),
    DeliveryOptions: z
      .intersection(
        DeliveryOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.',
          }),
      )
      .exactOptional(),
    ReputationOptions: z
      .intersection(
        ReputationOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines whether or not Amazon Pinpoint collects reputation metrics for the emails that you send that use the configuration set.',
          }),
      )
      .exactOptional(),
    SendingOptions: z
      .intersection(
        SendingOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines whether or not Amazon Pinpoint can send email that you send using the configuration set.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that define the tags (keys and values) that are associated with the configuration set.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a configuration set.' })

export type GetConfigurationSetResponseSchema = z.infer<typeof GetConfigurationSetResponseSchema>

export const EventDestinationNameSchema = z
  .string()
  .meta({
    description:
      '<p>The name of an event destination.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
  })

export type EventDestinationNameSchema = z.infer<typeof EventDestinationNameSchema>

export const EventDestinationSchema = z
  .object({
    Name: z.intersection(
      EventDestinationNameSchema,
      z.any().meta({ description: 'A name that identifies the event destination.' }),
    ),
    Enabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
          }),
      )
      .exactOptional(),
    MatchingEventTypes: z.intersection(
      EventTypesSchema,
      z
        .any()
        .meta({
          description:
            'The types of events that Amazon Pinpoint sends to the specified event destinations.',
        }),
    ),
    KinesisFirehoseDestination: z
      .intersection(
        KinesisFirehoseDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
          }),
      )
      .exactOptional(),
    CloudWatchDestination: z
      .intersection(
        CloudWatchDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
          }),
      )
      .exactOptional(),
    SnsDestination: z
      .intersection(
        SnsDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
          }),
      )
      .exactOptional(),
    PinpointDestination: z
      .intersection(
        PinpointDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines a Amazon Pinpoint destination for email events. You can use Amazon Pinpoint events to create attributes in Amazon Pinpoint projects. You can use these attributes to create segments for your campaigns.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.',
  })

export type EventDestinationSchema = z.infer<typeof EventDestinationSchema>

export const EventDestinationsSchema = z.array(EventDestinationSchema)

export type EventDestinationsSchema = z.infer<typeof EventDestinationsSchema>

export const GetConfigurationSetEventDestinationsResponseSchema = z
  .object({
    EventDestinations: z
      .intersection(
        EventDestinationsSchema,
        z
          .any()
          .meta({
            description:
              'An array that includes all of the events destinations that have been configured for the configuration set.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an event destination for a configuration set.' })

export type GetConfigurationSetEventDestinationsResponseSchema = z.infer<
  typeof GetConfigurationSetEventDestinationsResponseSchema
>

export const IpSchema = z
  .string()
  .meta({
    description: 'A dedicated IP address that is associated with your Amazon Pinpoint account.',
  })

export type IpSchema = z.infer<typeof IpSchema>

export const WarmupStatusSchema = z
  .enum(['IN_PROGRESS', 'DONE'])
  .meta({ description: 'The warmup status of a dedicated IP.' })

export type WarmupStatusSchema = z.infer<typeof WarmupStatusSchema>

export const Percentage100WrapperSchema = z.int()

export type Percentage100WrapperSchema = z.infer<typeof Percentage100WrapperSchema>

export const DedicatedIpSchema = z
  .object({
    Ip: z.intersection(
      IpSchema,
      z
        .any()
        .meta({
          description: 'An IP address that is reserved for use by your Amazon Pinpoint account.',
        }),
    ),
    WarmupStatus: z.intersection(
      WarmupStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The warm-up status of a dedicated IP address. The status can have one of the following values:</p> <ul> <li> <p> <code>IN_PROGRESS</code> – The IP address isn't ready to use because the dedicated IP warm-up process is ongoing.</p> </li> <li> <p> <code>DONE</code> – The dedicated IP warm-up process is complete, and the IP address is ready to use.</p> </li> </ul>",
        }),
    ),
    WarmupPercentage: z.intersection(
      Percentage100WrapperSchema,
      z
        .any()
        .meta({
          description:
            'Indicates how complete the dedicated IP warm-up process is. When this value equals 1, the address has completed the warm-up process and is ready for use.',
        }),
    ),
    PoolName: z
      .intersection(
        PoolNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the dedicated IP pool that the IP address is associated with.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about a dedicated IP address that is associated with your Amazon Pinpoint account.</p> <p/>',
  })

export type DedicatedIpSchema = z.infer<typeof DedicatedIpSchema>

export const GetDedicatedIpResponseSchema = z
  .object({
    DedicatedIp: z
      .intersection(
        DedicatedIpSchema,
        z
          .any()
          .meta({
            description: 'An object that contains information about a dedicated IP address.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a dedicated IP address.' })

export type GetDedicatedIpResponseSchema = z.infer<typeof GetDedicatedIpResponseSchema>

export const DedicatedIpListSchema = z
  .array(DedicatedIpSchema)
  .meta({
    description:
      'A list of dedicated IP addresses that are associated with your Amazon Pinpoint account.',
  })

export type DedicatedIpListSchema = z.infer<typeof DedicatedIpListSchema>

export const NextTokenSchema = z.string()

export type NextTokenSchema = z.infer<typeof NextTokenSchema>

export const GetDedicatedIpsResponseSchema = z
  .object({
    DedicatedIps: z
      .intersection(
        DedicatedIpListSchema,
        z
          .any()
          .meta({
            description:
              'A list of dedicated IP addresses that are reserved for use by your Amazon Pinpoint account.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that indicates that there are additional dedicated IP addresses to list. To view additional addresses, issue another request to <code>GetDedicatedIps</code>, passing this token in the <code>NextToken</code> parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the dedicated IP addresses that are associated with your Amazon Pinpoint account.',
  })

export type GetDedicatedIpsResponseSchema = z.infer<typeof GetDedicatedIpsResponseSchema>

export const DeliverabilityDashboardAccountStatusSchema = z
  .enum(['ACTIVE', 'PENDING_EXPIRATION', 'DISABLED'])
  .meta({
    description:
      'The current status of your Deliverability dashboard subscription. If this value is <code>PENDING_EXPIRATION</code>, your subscription is scheduled to expire at the end of the current calendar month.',
  })

export type DeliverabilityDashboardAccountStatusSchema = z.infer<
  typeof DeliverabilityDashboardAccountStatusSchema
>

export const DomainSchema = z.string()

export type DomainSchema = z.infer<typeof DomainSchema>

export const IspNameSchema = z.string().meta({ description: 'The name of an email provider.' })

export type IspNameSchema = z.infer<typeof IspNameSchema>

export const IspNameListSchema = z.array(IspNameSchema)

export type IspNameListSchema = z.infer<typeof IspNameListSchema>

export const InboxPlacementTrackingOptionSchema = z
  .object({
    Global: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether inbox placement data is being tracked for the domain.',
          }),
      )
      .exactOptional(),
    TrackedIsps: z
      .intersection(
        IspNameListSchema,
        z
          .any()
          .meta({
            description:
              'An array of strings, one for each major email provider that the inbox placement data applies to.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about the inbox placement data settings for a verified domain that’s associated with your AWS account. This data is available only if you enabled the Deliverability dashboard for the domain (<code>PutDeliverabilityDashboardOption</code> operation).',
  })

export type InboxPlacementTrackingOptionSchema = z.infer<typeof InboxPlacementTrackingOptionSchema>

export const DomainDeliverabilityTrackingOptionSchema = z
  .object({
    Domain: z
      .intersection(
        DomainSchema,
        z
          .any()
          .meta({
            description:
              'A verified domain that’s associated with your AWS account and currently has an active Deliverability dashboard subscription.',
          }),
      )
      .exactOptional(),
    SubscriptionStartDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date, in Unix time format, when you enabled the Deliverability dashboard for the domain.',
          }),
      )
      .exactOptional(),
    InboxPlacementTrackingOption: z
      .intersection(
        InboxPlacementTrackingOptionSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information about the inbox placement data settings for the domain.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
  })

export type DomainDeliverabilityTrackingOptionSchema = z.infer<
  typeof DomainDeliverabilityTrackingOptionSchema
>

export const DomainDeliverabilityTrackingOptionsSchema = z
  .array(DomainDeliverabilityTrackingOptionSchema)
  .meta({
    description:
      'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
  })

export type DomainDeliverabilityTrackingOptionsSchema = z.infer<
  typeof DomainDeliverabilityTrackingOptionsSchema
>

export const GetDeliverabilityDashboardOptionsResponseSchema = z
  .object({
    DashboardEnabled: z.intersection(
      EnabledSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the Deliverability dashboard is enabled for your Amazon Pinpoint account. If this value is <code>true</code>, the dashboard is enabled.',
        }),
    ),
    SubscriptionExpiryDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date, in Unix time format, when your current subscription to the Deliverability dashboard is scheduled to expire, if your subscription is scheduled to expire at the end of the current calendar month. This value is null if you have an active subscription that isn’t due to expire at the end of the month.',
          }),
      )
      .exactOptional(),
    AccountStatus: z
      .intersection(
        DeliverabilityDashboardAccountStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of your Deliverability dashboard subscription. If this value is <code>PENDING_EXPIRATION</code>, your subscription is scheduled to expire at the end of the current calendar month.',
          }),
      )
      .exactOptional(),
    ActiveSubscribedDomains: z
      .intersection(
        DomainDeliverabilityTrackingOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects, one for each verified domain that you use to send email and currently has an active Deliverability dashboard subscription that isn’t scheduled to expire at the end of the current calendar month.',
          }),
      )
      .exactOptional(),
    PendingExpirationSubscribedDomains: z
      .intersection(
        DomainDeliverabilityTrackingOptionsSchema,
        z
          .any()
          .meta({
            description:
              "An array of objects, one for each verified domain that you use to send email and currently has an active Deliverability dashboard subscription that's scheduled to expire at the end of the current calendar month.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that shows the status of the Deliverability dashboard for your Amazon Pinpoint account.',
  })

export type GetDeliverabilityDashboardOptionsResponseSchema = z.infer<
  typeof GetDeliverabilityDashboardOptionsResponseSchema
>

export const ReportNameSchema = z
  .string()
  .meta({
    description:
      'A name that helps you identify a report generated by the Deliverability dashboard.',
  })

export type ReportNameSchema = z.infer<typeof ReportNameSchema>

export const DeliverabilityTestSubjectSchema = z
  .string()
  .meta({
    description:
      'The subject line for an email that you submitted in a predictive inbox placement test.',
  })

export type DeliverabilityTestSubjectSchema = z.infer<typeof DeliverabilityTestSubjectSchema>

export const EmailAddressSchema = z.string()

export type EmailAddressSchema = z.infer<typeof EmailAddressSchema>

export const DeliverabilityTestReportSchema = z
  .object({
    ReportId: z
      .intersection(
        ReportIdSchema,
        z
          .any()
          .meta({
            description: 'A unique string that identifies the predictive inbox placement test.',
          }),
      )
      .exactOptional(),
    ReportName: z
      .intersection(
        ReportNameSchema,
        z
          .any()
          .meta({
            description: 'A name that helps you identify a predictive inbox placement test report.',
          }),
      )
      .exactOptional(),
    Subject: z
      .intersection(
        DeliverabilityTestSubjectSchema,
        z
          .any()
          .meta({
            description:
              'The subject line for an email that you submitted in a predictive inbox placement test.',
          }),
      )
      .exactOptional(),
    FromEmailAddress: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description:
              'The sender address that you specified for the predictive inbox placement test.',
          }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the predictive inbox placement test was created, in Unix time format.',
          }),
      )
      .exactOptional(),
    DeliverabilityTestStatus: z
      .intersection(
        DeliverabilityTestStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> to view the results of the test.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An object that contains metadata related to a predictive inbox placement test.',
  })

export type DeliverabilityTestReportSchema = z.infer<typeof DeliverabilityTestReportSchema>

export const PercentageSchema = z
  .number()
  .meta({ description: 'An object that contains information about inbox placement percentages.' })

export type PercentageSchema = z.infer<typeof PercentageSchema>

export const PlacementStatisticsSchema = z
  .object({
    InboxPercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              "The percentage of emails that arrived in recipients' inboxes during the predictive inbox placement test.",
          }),
      )
      .exactOptional(),
    SpamPercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              "The percentage of emails that arrived in recipients' spam or junk mail folders during the predictive inbox placement test.",
          }),
      )
      .exactOptional(),
    MissingPercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              "The percentage of emails that didn't arrive in recipients' inboxes at all during the predictive inbox placement test.",
          }),
      )
      .exactOptional(),
    SpfPercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of emails that were authenticated by using Sender Policy Framework (SPF) during the predictive inbox placement test.',
          }),
      )
      .exactOptional(),
    DkimPercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of emails that were authenticated by using DomainKeys Identified Mail (DKIM) during the predictive inbox placement test.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that contains inbox placement data for an email provider.' })

export type PlacementStatisticsSchema = z.infer<typeof PlacementStatisticsSchema>

export const IspPlacementSchema = z
  .object({
    IspName: z
      .intersection(
        IspNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the email provider that the inbox placement data applies to.',
          }),
      )
      .exactOptional(),
    PlacementStatistics: z
      .intersection(
        PlacementStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains inbox placement metrics for a specific email provider.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that describes how email sent during the predictive inbox placement test was handled by a certain email provider.',
  })

export type IspPlacementSchema = z.infer<typeof IspPlacementSchema>

export const IspPlacementsSchema = z.array(IspPlacementSchema)

export type IspPlacementsSchema = z.infer<typeof IspPlacementsSchema>

export const MessageContentSchema = z
  .string()
  .meta({ description: 'The body of an email message.' })

export type MessageContentSchema = z.infer<typeof MessageContentSchema>

export const GetDeliverabilityTestReportResponseSchema = z
  .object({
    DeliverabilityTestReport: z.intersection(
      DeliverabilityTestReportSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains the results of the predictive inbox placement test.',
        }),
    ),
    OverallPlacement: z.intersection(
      PlacementStatisticsSchema,
      z
        .any()
        .meta({
          description:
            "An object that specifies how many test messages that were sent during the predictive inbox placement test were delivered to recipients' inboxes, how many were sent to recipients' spam folders, and how many weren't delivered.",
        }),
    ),
    IspPlacements: z.intersection(
      IspPlacementsSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes how the test email was handled by several email providers, including Gmail, Hotmail, Yahoo, AOL, and others.',
        }),
    ),
    Message: z
      .intersection(
        MessageContentSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains the message that you sent when you performed this predictive inbox placement test.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that define the tags (keys and values) that are associated with the predictive inbox placement test.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The results of the predictive inbox placement test.' })

export type GetDeliverabilityTestReportResponseSchema = z.infer<
  typeof GetDeliverabilityTestReportResponseSchema
>

export const CampaignIdSchema = z.string()

export type CampaignIdSchema = z.infer<typeof CampaignIdSchema>

export const ImageUrlSchema = z.string()

export type ImageUrlSchema = z.infer<typeof ImageUrlSchema>

export const SubjectSchema = z.string()

export type SubjectSchema = z.infer<typeof SubjectSchema>

export const IdentitySchema = z.string()

export type IdentitySchema = z.infer<typeof IdentitySchema>

export const IpListSchema = z.array(IpSchema)

export type IpListSchema = z.infer<typeof IpListSchema>

export const VolumeSchema = z
  .int()
  .meta({ description: 'An object that contains information about inbox placement volume.' })

export type VolumeSchema = z.infer<typeof VolumeSchema>

export const EspSchema = z.string()

export type EspSchema = z.infer<typeof EspSchema>

export const EspsSchema = z.array(EspSchema)

export type EspsSchema = z.infer<typeof EspsSchema>

export const DomainDeliverabilityCampaignSchema = z
  .object({
    CampaignId: z
      .intersection(
        CampaignIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the campaign. Amazon Pinpoint automatically generates and assigns this identifier to a campaign. This value is not the same as the campaign identifier that Amazon Pinpoint assigns to campaigns that you create and manage by using the Amazon Pinpoint API or the Amazon Pinpoint console.',
          }),
      )
      .exactOptional(),
    ImageUrl: z
      .intersection(
        ImageUrlSchema,
        z
          .any()
          .meta({
            description:
              'The URL of an image that contains a snapshot of the email message that was sent.',
          }),
      )
      .exactOptional(),
    Subject: z
      .intersection(
        SubjectSchema,
        z.any().meta({ description: 'The subject line, or title, of the email message.' }),
      )
      .exactOptional(),
    FromAddress: z
      .intersection(
        IdentitySchema,
        z
          .any()
          .meta({
            description: 'The verified email address that the email message was sent from.',
          }),
      )
      .exactOptional(),
    SendingIps: z
      .intersection(
        IpListSchema,
        z.any().meta({ description: 'The IP addresses that were used to send the email message.' }),
      )
      .exactOptional(),
    FirstSeenDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The first time, in Unix time format, when the email message was delivered to any recipient's inbox. This value can help you determine how long it took for a campaign to deliver an email message.",
          }),
      )
      .exactOptional(),
    LastSeenDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The last time, in Unix time format, when the email message was delivered to any recipient's inbox. This value can help you determine how long it took for a campaign to deliver an email message.",
          }),
      )
      .exactOptional(),
    InboxCount: z
      .intersection(
        VolumeSchema,
        z
          .any()
          .meta({
            description: 'The number of email messages that were delivered to recipients’ inboxes.',
          }),
      )
      .exactOptional(),
    SpamCount: z
      .intersection(
        VolumeSchema,
        z
          .any()
          .meta({
            description:
              "The number of email messages that were delivered to recipients' spam or junk mail folders.",
          }),
      )
      .exactOptional(),
    ReadRate: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of email messages that were opened by recipients. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
          }),
      )
      .exactOptional(),
    DeleteRate: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of email messages that were deleted by recipients, without being opened first. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
          }),
      )
      .exactOptional(),
    ReadDeleteRate: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of email messages that were opened and then deleted by recipients. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
          }),
      )
      .exactOptional(),
    ProjectedVolume: z
      .intersection(
        VolumeSchema,
        z
          .any()
          .meta({
            description: 'The projected number of recipients that the email message was sent to.',
          }),
      )
      .exactOptional(),
    Esps: z
      .intersection(
        EspsSchema,
        z.any().meta({ description: 'The major email providers who handled the email message.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  })

export type DomainDeliverabilityCampaignSchema = z.infer<typeof DomainDeliverabilityCampaignSchema>

export const GetDomainDeliverabilityCampaignResponseSchema = z
  .object({
    DomainDeliverabilityCampaign: z.intersection(
      DomainDeliverabilityCampaignSchema,
      z
        .any()
        .meta({ description: 'An object that contains the deliverability data for the campaign.' }),
    ),
  })
  .meta({
    description:
      'An object that contains all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  })

export type GetDomainDeliverabilityCampaignResponseSchema = z.infer<
  typeof GetDomainDeliverabilityCampaignResponseSchema
>

export const VolumeStatisticsSchema = z
  .object({
    InboxRawCount: z
      .intersection(
        VolumeSchema,
        z
          .any()
          .meta({ description: "The total number of emails that arrived in recipients' inboxes." }),
      )
      .exactOptional(),
    SpamRawCount: z
      .intersection(
        VolumeSchema,
        z
          .any()
          .meta({
            description:
              "The total number of emails that arrived in recipients' spam or junk mail folders.",
          }),
      )
      .exactOptional(),
    ProjectedInbox: z
      .intersection(
        VolumeSchema,
        z
          .any()
          .meta({
            description:
              "An estimate of the percentage of emails sent from the current domain that will arrive in recipients' inboxes.",
          }),
      )
      .exactOptional(),
    ProjectedSpam: z
      .intersection(
        VolumeSchema,
        z
          .any()
          .meta({
            description:
              "An estimate of the percentage of emails sent from the current domain that will arrive in recipients' spam or junk mail folders.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about the amount of email that was delivered to recipients.',
  })

export type VolumeStatisticsSchema = z.infer<typeof VolumeStatisticsSchema>

export const DomainIspPlacementSchema = z
  .object({
    IspName: z
      .intersection(
        IspNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the email provider that the inbox placement data applies to.',
          }),
      )
      .exactOptional(),
    InboxRawCount: z
      .intersection(
        VolumeSchema,
        z
          .any()
          .meta({
            description:
              "The total number of messages that were sent from the selected domain to the specified email provider that arrived in recipients' inboxes.",
          }),
      )
      .exactOptional(),
    SpamRawCount: z
      .intersection(
        VolumeSchema,
        z
          .any()
          .meta({
            description:
              "The total number of messages that were sent from the selected domain to the specified email provider that arrived in recipients' spam or junk mail folders.",
          }),
      )
      .exactOptional(),
    InboxPercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              "The percentage of messages that were sent from the selected domain to the specified email provider that arrived in recipients' inboxes.",
          }),
      )
      .exactOptional(),
    SpamPercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              "The percentage of messages that were sent from the selected domain to the specified email provider that arrived in recipients' spam or junk mail folders.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains inbox placement data for email sent from one of your email domains to a specific email provider.',
  })

export type DomainIspPlacementSchema = z.infer<typeof DomainIspPlacementSchema>

export const DomainIspPlacementsSchema = z.array(DomainIspPlacementSchema)

export type DomainIspPlacementsSchema = z.infer<typeof DomainIspPlacementsSchema>

export const OverallVolumeSchema = z
  .object({
    VolumeStatistics: z
      .intersection(
        VolumeStatisticsSchema,
        z
          .any()
          .meta({
            description:
              "An object that contains information about the numbers of messages that arrived in recipients' inboxes and junk mail folders.",
          }),
      )
      .exactOptional(),
    ReadRatePercent: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of emails that were sent from the domain that were read by their recipients.',
          }),
      )
      .exactOptional(),
    DomainIspPlacements: z
      .intersection(
        DomainIspPlacementsSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains inbox and junk mail placement metrics for individual email providers.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about email that was sent from the selected domain.',
  })

export type OverallVolumeSchema = z.infer<typeof OverallVolumeSchema>

export const DailyVolumeSchema = z
  .object({
    StartDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The date that the DailyVolume metrics apply to, in Unix time.' }),
      )
      .exactOptional(),
    VolumeStatistics: z
      .intersection(
        VolumeStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains inbox placement metrics for a specific day in the analysis period.',
          }),
      )
      .exactOptional(),
    DomainIspPlacements: z
      .intersection(
        DomainIspPlacementsSchema,
        z
          .any()
          .meta({
            description:
              "An object that contains inbox placement metrics for a specified day in the analysis period, broken out by the recipient's email provider.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about the volume of email sent on each day of the analysis period.',
  })

export type DailyVolumeSchema = z.infer<typeof DailyVolumeSchema>

export const DailyVolumesSchema = z.array(DailyVolumeSchema)

export type DailyVolumesSchema = z.infer<typeof DailyVolumesSchema>

export const GetDomainStatisticsReportResponseSchema = z
  .object({
    OverallVolume: z.intersection(
      OverallVolumeSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains deliverability metrics for the domain that you specified. The data in this object is a summary of all of the data that was collected from the <code>StartDate</code> to the <code>EndDate</code>.',
        }),
    ),
    DailyVolumes: z.intersection(
      DailyVolumesSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains deliverability metrics for the domain that you specified. This object contains data for each day, starting on the <code>StartDate</code> and ending on the <code>EndDate</code>.',
        }),
    ),
  })
  .meta({
    description:
      'An object that includes statistics that are related to the domain that you specified.',
  })

export type GetDomainStatisticsReportResponseSchema = z.infer<
  typeof GetDomainStatisticsReportResponseSchema
>

export const MailFromDomainNameSchema = z
  .string()
  .meta({ description: 'The domain that you want to use as a MAIL FROM domain.' })

export type MailFromDomainNameSchema = z.infer<typeof MailFromDomainNameSchema>

export const MailFromDomainStatusSchema = z
  .enum(['PENDING', 'SUCCESS', 'FAILED', 'TEMPORARY_FAILURE'])
  .meta({
    description:
      "<p>The status of the MAIL FROM domain. This status can have the following values:</p> <ul> <li> <p> <code>PENDING</code> – Amazon Pinpoint hasn't started searching for the MX record yet.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon Pinpoint detected the required MX record for the MAIL FROM domain.</p> </li> <li> <p> <code>FAILED</code> – Amazon Pinpoint can't find the required MX record, or the record no longer exists.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon Pinpoint from determining the status of the MAIL FROM domain.</p> </li> </ul>",
  })

export type MailFromDomainStatusSchema = z.infer<typeof MailFromDomainStatusSchema>

export const BehaviorOnMxFailureSchema = z
  .enum(['USE_DEFAULT_VALUE', 'REJECT_MESSAGE'])
  .meta({
    description:
      "<p>The action that you want Amazon Pinpoint to take if it can't read the required MX record for a custom MAIL FROM domain. When you set this value to <code>UseDefaultValue</code>, Amazon Pinpoint uses <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, Amazon Pinpoint returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
  })

export type BehaviorOnMxFailureSchema = z.infer<typeof BehaviorOnMxFailureSchema>

export const MailFromAttributesSchema = z
  .object({
    MailFromDomain: z.intersection(
      MailFromDomainNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of a domain that an email identity uses as a custom MAIL FROM domain.',
        }),
    ),
    MailFromDomainStatus: z.intersection(
      MailFromDomainStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The status of the MAIL FROM domain. This status can have the following values:</p> <ul> <li> <p> <code>PENDING</code> – Amazon Pinpoint hasn't started searching for the MX record yet.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon Pinpoint detected the required MX record for the MAIL FROM domain.</p> </li> <li> <p> <code>FAILED</code> – Amazon Pinpoint can't find the required MX record, or the record no longer exists.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon Pinpoint from determining the status of the MAIL FROM domain.</p> </li> </ul>",
        }),
    ),
    BehaviorOnMxFailure: z.intersection(
      BehaviorOnMxFailureSchema,
      z
        .any()
        .meta({
          description:
            "<p>The action that Amazon Pinpoint to takes if it can't read the required MX record for a custom MAIL FROM domain. When you set this value to <code>UseDefaultValue</code>, Amazon Pinpoint uses <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, Amazon Pinpoint returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
        }),
    ),
  })
  .meta({ description: 'A list of attributes that are associated with a MAIL FROM domain.' })

export type MailFromAttributesSchema = z.infer<typeof MailFromAttributesSchema>

export const GetEmailIdentityResponseSchema = z
  .object({
    IdentityType: z
      .intersection(IdentityTypeSchema, z.any().meta({ description: 'The email identity type.' }))
      .exactOptional(),
    FeedbackForwardingStatus: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              "<p>The feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, Amazon Pinpoint sends you email notifications when bounce or complaint events occur. Amazon Pinpoint sends this notification to the address that you specified in the Return-Path header of the original email.</p> <p>When you set this value to <code>false</code>, Amazon Pinpoint sends notifications through other mechanisms, such as by notifying an Amazon SNS topic or another event destination. You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications, Amazon Pinpoint sends an email notification when these events occur (even if this setting is disabled).</p>",
          }),
      )
      .exactOptional(),
    VerifiedForSendingStatus: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether or not the identity is verified. In Amazon Pinpoint, you can only send email from verified email addresses or domains. For more information about verifying identities, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-email-manage-verify.html">Amazon Pinpoint User Guide</a>.',
          }),
      )
      .exactOptional(),
    DkimAttributes: z
      .intersection(
        DkimAttributesSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information about the DKIM attributes for the identity. This object includes the tokens that you use to create the CNAME records that are required to complete the DKIM verification process.',
          }),
      )
      .exactOptional(),
    MailFromAttributes: z
      .intersection(
        MailFromAttributesSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information about the Mail-From attributes for the email identity.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that define the tags (keys and values) that are associated with the email identity.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about an email identity.' })

export type GetEmailIdentityResponseSchema = z.infer<typeof GetEmailIdentityResponseSchema>

export const ConfigurationSetNameListSchema = z.array(ConfigurationSetNameSchema)

export type ConfigurationSetNameListSchema = z.infer<typeof ConfigurationSetNameListSchema>

export const ListConfigurationSetsResponseSchema = z
  .object({
    ConfigurationSets: z
      .intersection(
        ConfigurationSetNameListSchema,
        z
          .any()
          .meta({
            description:
              'An array that contains all of the configuration sets in your Amazon Pinpoint account in the current AWS Region.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that indicates that there are additional configuration sets to list. To view additional configuration sets, issue another request to <code>ListConfigurationSets</code>, and pass this token in the <code>NextToken</code> parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of configuration sets in your Amazon Pinpoint account in the current AWS Region.',
  })

export type ListConfigurationSetsResponseSchema = z.infer<
  typeof ListConfigurationSetsResponseSchema
>

export const ListOfDedicatedIpPoolsSchema = z
  .array(PoolNameSchema)
  .meta({
    description:
      'A list of dedicated IP pools that are associated with your Amazon Pinpoint account.',
  })

export type ListOfDedicatedIpPoolsSchema = z.infer<typeof ListOfDedicatedIpPoolsSchema>

export const ListDedicatedIpPoolsResponseSchema = z
  .object({
    DedicatedIpPools: z
      .intersection(
        ListOfDedicatedIpPoolsSchema,
        z
          .any()
          .meta({
            description:
              'A list of all of the dedicated IP pools that are associated with your Amazon Pinpoint account.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that indicates that there are additional IP pools to list. To view additional IP pools, issue another request to <code>ListDedicatedIpPools</code>, passing this token in the <code>NextToken</code> parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of dedicated IP pools.' })

export type ListDedicatedIpPoolsResponseSchema = z.infer<typeof ListDedicatedIpPoolsResponseSchema>

export const DeliverabilityTestReportsSchema = z.array(DeliverabilityTestReportSchema)

export type DeliverabilityTestReportsSchema = z.infer<typeof DeliverabilityTestReportsSchema>

export const ListDeliverabilityTestReportsResponseSchema = z
  .object({
    DeliverabilityTestReports: z.intersection(
      DeliverabilityTestReportsSchema,
      z
        .any()
        .meta({
          description:
            "An object that contains a lists of predictive inbox placement tests that you've performed.",
        }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that indicates that there are additional predictive inbox placement tests to list. To view additional predictive inbox placement tests, issue another request to <code>ListDeliverabilityTestReports</code>, and pass this token in the <code>NextToken</code> parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of the predictive inbox placement test reports that are available for your account, regardless of whether or not those tests are complete.',
  })

export type ListDeliverabilityTestReportsResponseSchema = z.infer<
  typeof ListDeliverabilityTestReportsResponseSchema
>

export const DomainDeliverabilityCampaignListSchema = z
  .array(DomainDeliverabilityCampaignSchema)
  .meta({ description: '<p/>' })

export type DomainDeliverabilityCampaignListSchema = z.infer<
  typeof DomainDeliverabilityCampaignListSchema
>

export const ListDomainDeliverabilityCampaignsResponseSchema = z
  .object({
    DomainDeliverabilityCampaigns: z.intersection(
      DomainDeliverabilityCampaignListSchema,
      z
        .any()
        .meta({
          description:
            'An array of responses, one for each campaign that used the domain to send email during the specified time range.',
        }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that’s returned from a previous call to the <code>ListDomainDeliverabilityCampaigns</code> operation. This token indicates the position of the campaign in the list of campaigns.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An array of objects that provide deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard (<code>PutDeliverabilityDashboardOption</code> operation) for the domain.',
  })

export type ListDomainDeliverabilityCampaignsResponseSchema = z.infer<
  typeof ListDomainDeliverabilityCampaignsResponseSchema
>

export const IdentityInfoSchema = z
  .object({
    IdentityType: z
      .intersection(
        IdentityTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The email identity type. The identity type can be one of the following:</p> <ul> <li> <p> <code>EMAIL_ADDRESS</code> – The identity is an email address.</p> </li> <li> <p> <code>DOMAIN</code> – The identity is a domain.</p> </li> <li> <p> <code>MANAGED_DOMAIN</code> – The identity is a domain that is managed by AWS.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    IdentityName: z
      .intersection(
        IdentitySchema,
        z.any().meta({ description: 'The address or domain of the identity.' }),
      )
      .exactOptional(),
    SendingEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether or not you can send email from the identity.</p> <p>In Amazon Pinpoint, an identity is an email address or domain that you send email from. Before you can send email from an identity, you have to demostrate that you own the identity, and that you authorize Amazon Pinpoint to send email from that identity.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an email identity.' })

export type IdentityInfoSchema = z.infer<typeof IdentityInfoSchema>

export const IdentityInfoListSchema = z.array(IdentityInfoSchema)

export type IdentityInfoListSchema = z.infer<typeof IdentityInfoListSchema>

export const ListEmailIdentitiesResponseSchema = z
  .object({
    EmailIdentities: z
      .intersection(
        IdentityInfoListSchema,
        z
          .any()
          .meta({
            description:
              'An array that includes all of the identities associated with your Amazon Pinpoint account.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that indicates that there are additional configuration sets to list. To view additional configuration sets, issue another request to <code>ListEmailIdentities</code>, and pass this token in the <code>NextToken</code> parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A list of all of the identities that you've attempted to verify for use with Amazon Pinpoint, regardless of whether or not those identities were successfully verified.",
  })

export type ListEmailIdentitiesResponseSchema = z.infer<typeof ListEmailIdentitiesResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'An array that lists all the tags that are associated with the resource. Each tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>)',
      }),
  ),
})

export type ListTagsForResourceResponseSchema = z.infer<typeof ListTagsForResourceResponseSchema>

export const PutAccountDedicatedIpWarmupAttributesResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutAccountDedicatedIpWarmupAttributesResponseSchema = z.infer<
  typeof PutAccountDedicatedIpWarmupAttributesResponseSchema
>

export const PutAccountSendingAttributesResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutAccountSendingAttributesResponseSchema = z.infer<
  typeof PutAccountSendingAttributesResponseSchema
>

export const PutConfigurationSetDeliveryOptionsResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutConfigurationSetDeliveryOptionsResponseSchema = z.infer<
  typeof PutConfigurationSetDeliveryOptionsResponseSchema
>

export const PutConfigurationSetReputationOptionsResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutConfigurationSetReputationOptionsResponseSchema = z.infer<
  typeof PutConfigurationSetReputationOptionsResponseSchema
>

export const PutConfigurationSetSendingOptionsResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutConfigurationSetSendingOptionsResponseSchema = z.infer<
  typeof PutConfigurationSetSendingOptionsResponseSchema
>

export const PutConfigurationSetTrackingOptionsResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutConfigurationSetTrackingOptionsResponseSchema = z.infer<
  typeof PutConfigurationSetTrackingOptionsResponseSchema
>

export const PutDedicatedIpInPoolResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutDedicatedIpInPoolResponseSchema = z.infer<typeof PutDedicatedIpInPoolResponseSchema>

export const PutDedicatedIpWarmupAttributesResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutDedicatedIpWarmupAttributesResponseSchema = z.infer<
  typeof PutDedicatedIpWarmupAttributesResponseSchema
>

export const PutDeliverabilityDashboardOptionResponseSchema = z
  .object({})
  .meta({
    description:
      'A response that indicates whether the Deliverability dashboard is enabled for your Amazon Pinpoint account.',
  })

export type PutDeliverabilityDashboardOptionResponseSchema = z.infer<
  typeof PutDeliverabilityDashboardOptionResponseSchema
>

export const PutEmailIdentityDkimAttributesResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutEmailIdentityDkimAttributesResponseSchema = z.infer<
  typeof PutEmailIdentityDkimAttributesResponseSchema
>

export const PutEmailIdentityFeedbackAttributesResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutEmailIdentityFeedbackAttributesResponseSchema = z.infer<
  typeof PutEmailIdentityFeedbackAttributesResponseSchema
>

export const PutEmailIdentityMailFromAttributesResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutEmailIdentityMailFromAttributesResponseSchema = z.infer<
  typeof PutEmailIdentityMailFromAttributesResponseSchema
>

export const OutboundMessageIdSchema = z.string()

export type OutboundMessageIdSchema = z.infer<typeof OutboundMessageIdSchema>

export const SendEmailResponseSchema = z
  .object({
    MessageId: z
      .intersection(
        OutboundMessageIdSchema,
        z
          .any()
          .meta({
            description:
              "<p>A unique identifier for the message that is generated when Amazon Pinpoint accepts the message.</p> <note> <p>It is possible for Amazon Pinpoint to accept a message without sending it. This can happen when the message you're trying to send has an attachment doesn't pass a virus check, or when you send a templated email that contains invalid personalization content, for example.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A unique message ID that you receive when Amazon Pinpoint accepts an email for sending.',
  })

export type SendEmailResponseSchema = z.infer<typeof SendEmailResponseSchema>

export const EmailAddressListSchema = z.array(EmailAddressSchema)

export type EmailAddressListSchema = z.infer<typeof EmailAddressListSchema>

export const MessageTagNameSchema = z
  .string()
  .meta({
    description:
      '<p>The name of the message tag. The message tag name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
  })

export type MessageTagNameSchema = z.infer<typeof MessageTagNameSchema>

export const MessageTagValueSchema = z
  .string()
  .meta({
    description:
      '<p>The value of the message tag. The message tag value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
  })

export type MessageTagValueSchema = z.infer<typeof MessageTagValueSchema>

export const MessageTagSchema = z
  .object({
    Name: z.intersection(
      MessageTagNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the message tag. The message tag name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
        }),
    ),
    Value: z.intersection(
      MessageTagValueSchema,
      z
        .any()
        .meta({
          description:
            '<p>The value of the message tag. The message tag value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      'Contains the name and value of a tag that you apply to an email. You can use message tags when you publish email sending events. ',
  })

export type MessageTagSchema = z.infer<typeof MessageTagSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponseSchema = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponseSchema = z.infer<typeof UntagResourceResponseSchema>

export const UpdateConfigurationSetEventDestinationResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type UpdateConfigurationSetEventDestinationResponseSchema = z.infer<
  typeof UpdateConfigurationSetEventDestinationResponseSchema
>

export const BlacklistItemNamesSchema = z.array(BlacklistItemNameSchema)

export type BlacklistItemNamesSchema = z.infer<typeof BlacklistItemNamesSchema>

export const EventDestinationDefinitionSchema = z
  .object({
    Enabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
          }),
      )
      .exactOptional(),
    MatchingEventTypes: z
      .intersection(
        EventTypesSchema,
        z
          .any()
          .meta({
            description:
              'An array that specifies which events Amazon Pinpoint should send to the destinations in this <code>EventDestinationDefinition</code>.',
          }),
      )
      .exactOptional(),
    KinesisFirehoseDestination: z
      .intersection(
        KinesisFirehoseDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
          }),
      )
      .exactOptional(),
    CloudWatchDestination: z
      .intersection(
        CloudWatchDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
          }),
      )
      .exactOptional(),
    SnsDestination: z
      .intersection(
        SnsDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
          }),
      )
      .exactOptional(),
    PinpointDestination: z
      .intersection(
        PinpointDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines a Amazon Pinpoint destination for email events. You can use Amazon Pinpoint events to create attributes in Amazon Pinpoint projects. You can use these attributes to create segments for your campaigns.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
  })

export type EventDestinationDefinitionSchema = z.infer<typeof EventDestinationDefinitionSchema>

export const CreateConfigurationSetEventDestinationRequestSchema = z
  .object({
    EventDestinationName: z.intersection(
      EventDestinationNameSchema,
      z
        .any()
        .meta({
          description: 'A name that identifies the event destination within the configuration set.',
        }),
    ),
    EventDestination: z.intersection(
      EventDestinationDefinitionSchema,
      z.any().meta({ description: 'An object that defines the event destination.' }),
    ),
  })
  .meta({ description: 'A request to add an event destination to a configuration set.' })

export type CreateConfigurationSetEventDestinationRequestSchema = z.infer<
  typeof CreateConfigurationSetEventDestinationRequestSchema
>

export const CreateConfigurationSetRequestSchema = z
  .object({
    ConfigurationSetName: z.intersection(
      ConfigurationSetNameSchema,
      z.any().meta({ description: 'The name of the configuration set.' }),
    ),
    TrackingOptions: z
      .intersection(
        TrackingOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines the open and click tracking options for emails that you send using the configuration set.',
          }),
      )
      .exactOptional(),
    DeliveryOptions: z
      .intersection(
        DeliveryOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.',
          }),
      )
      .exactOptional(),
    ReputationOptions: z
      .intersection(
        ReputationOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines whether or not Amazon Pinpoint collects reputation metrics for the emails that you send that use the configuration set.',
          }),
      )
      .exactOptional(),
    SendingOptions: z
      .intersection(
        SendingOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines whether or not Amazon Pinpoint can send email that you send using the configuration set.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that define the tags (keys and values) that you want to associate with the configuration set.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to create a configuration set.' })

export type CreateConfigurationSetRequestSchema = z.infer<
  typeof CreateConfigurationSetRequestSchema
>

export const CreateDedicatedIpPoolRequestSchema = z
  .object({
    PoolName: z.intersection(
      PoolNameSchema,
      z.any().meta({ description: 'The name of the dedicated IP pool.' }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines the tags (keys and values) that you want to associate with the pool.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to create a new dedicated IP pool.' })

export type CreateDedicatedIpPoolRequestSchema = z.infer<typeof CreateDedicatedIpPoolRequestSchema>

export const EmailContentSchema = z
  .object({
    Simple: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'The simple email message. The message consists of a subject and a message body.',
          }),
      )
      .exactOptional(),
    Raw: z
      .intersection(
        RawMessageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that Amazon Pinpoint supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Template: z
      .intersection(
        TemplateSchema,
        z.any().meta({ description: 'The template to use for the email message.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
  })

export type EmailContentSchema = z.infer<typeof EmailContentSchema>

export const CreateDeliverabilityTestReportRequestSchema = z
  .object({
    ReportName: z
      .intersection(
        ReportNameSchema,
        z
          .any()
          .meta({
            description:
              'A unique name that helps you to identify the predictive inbox placement test when you retrieve the results.',
          }),
      )
      .exactOptional(),
    FromEmailAddress: z.intersection(
      EmailAddressSchema,
      z
        .any()
        .meta({
          description:
            'The email address that the predictive inbox placement test email was sent from.',
        }),
    ),
    Content: z.intersection(
      EmailContentSchema,
      z
        .any()
        .meta({
          description:
            'The HTML body of the message that you sent when you performed the predictive inbox placement test.',
        }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that define the tags (keys and values) that you want to associate with the predictive inbox placement test.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A request to perform a predictive inbox placement test. Predictive inbox placement tests can help you predict how your messages will be handled by various email providers around the world. When you perform a predictive inbox placement test, you provide a sample message that contains the content that you plan to send to your customers. Amazon Pinpoint then sends that message to special email addresses spread across several major email providers. After about 24 hours, the test is complete, and you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
  })

export type CreateDeliverabilityTestReportRequestSchema = z.infer<
  typeof CreateDeliverabilityTestReportRequestSchema
>

export const CreateEmailIdentityRequestSchema = z
  .object({
    EmailIdentity: z.intersection(
      IdentitySchema,
      z.any().meta({ description: 'The email address or domain that you want to verify.' }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that define the tags (keys and values) that you want to associate with the email identity.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A request to begin the verification process for an email identity (an email address or domain).',
  })

export type CreateEmailIdentityRequestSchema = z.infer<typeof CreateEmailIdentityRequestSchema>

export const DeleteConfigurationSetEventDestinationRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete an event destination from a configuration set.' })

export type DeleteConfigurationSetEventDestinationRequestSchema = z.infer<
  typeof DeleteConfigurationSetEventDestinationRequestSchema
>

export const DeleteConfigurationSetRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete a configuration set.' })

export type DeleteConfigurationSetRequestSchema = z.infer<
  typeof DeleteConfigurationSetRequestSchema
>

export const DeleteDedicatedIpPoolRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete a dedicated IP pool.' })

export type DeleteDedicatedIpPoolRequestSchema = z.infer<typeof DeleteDedicatedIpPoolRequestSchema>

export const DeleteEmailIdentityRequestSchema = z
  .object({})
  .meta({
    description:
      'A request to delete an existing email identity. When you delete an identity, you lose the ability to use Amazon Pinpoint to send email from that identity. You can restore your ability to send email by completing the verification process for the identity again.',
  })

export type DeleteEmailIdentityRequestSchema = z.infer<typeof DeleteEmailIdentityRequestSchema>

export const DestinationSchema = z
  .object({
    ToAddresses: z
      .intersection(
        EmailAddressListSchema,
        z
          .any()
          .meta({
            description:
              'An array that contains the email addresses of the "To" recipients for the email.',
          }),
      )
      .exactOptional(),
    CcAddresses: z
      .intersection(
        EmailAddressListSchema,
        z
          .any()
          .meta({
            description:
              'An array that contains the email addresses of the "CC" (carbon copy) recipients for the email.',
          }),
      )
      .exactOptional(),
    BccAddresses: z
      .intersection(
        EmailAddressListSchema,
        z
          .any()
          .meta({
            description:
              'An array that contains the email addresses of the "BCC" (blind carbon copy) recipients for the email.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that describes the recipients for an email.' })

export type DestinationSchema = z.infer<typeof DestinationSchema>

export const GetAccountRequestSchema = z
  .object({})
  .meta({
    description:
      'A request to obtain information about the email-sending capabilities of your Amazon Pinpoint account.',
  })

export type GetAccountRequestSchema = z.infer<typeof GetAccountRequestSchema>

export const GetBlacklistReportsRequestSchema = z
  .object({})
  .meta({
    description:
      'A request to retrieve a list of the blacklists that your dedicated IP addresses appear on.',
  })

export type GetBlacklistReportsRequestSchema = z.infer<typeof GetBlacklistReportsRequestSchema>

export const GetConfigurationSetEventDestinationsRequestSchema = z
  .object({})
  .meta({
    description:
      'A request to obtain information about the event destinations for a configuration set.',
  })

export type GetConfigurationSetEventDestinationsRequestSchema = z.infer<
  typeof GetConfigurationSetEventDestinationsRequestSchema
>

export const GetConfigurationSetRequestSchema = z
  .object({})
  .meta({ description: 'A request to obtain information about a configuration set.' })

export type GetConfigurationSetRequestSchema = z.infer<typeof GetConfigurationSetRequestSchema>

export const GetDedicatedIpRequestSchema = z
  .object({})
  .meta({ description: 'A request to obtain more information about a dedicated IP address.' })

export type GetDedicatedIpRequestSchema = z.infer<typeof GetDedicatedIpRequestSchema>

export const MaxItemsSchema = z.int()

export type MaxItemsSchema = z.infer<typeof MaxItemsSchema>

export const GetDedicatedIpsRequestSchema = z
  .object({})
  .meta({ description: 'A request to obtain more information about dedicated IP pools.' })

export type GetDedicatedIpsRequestSchema = z.infer<typeof GetDedicatedIpsRequestSchema>

export const GetDeliverabilityDashboardOptionsRequestSchema = z
  .object({})
  .meta({
    description:
      '<p>Retrieve information about the status of the Deliverability dashboard for your Amazon Pinpoint account. When the Deliverability dashboard is enabled, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon Pinpoint. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon Pinpoint. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
  })

export type GetDeliverabilityDashboardOptionsRequestSchema = z.infer<
  typeof GetDeliverabilityDashboardOptionsRequestSchema
>

export const GetDeliverabilityTestReportRequestSchema = z
  .object({})
  .meta({ description: 'A request to retrieve the results of a predictive inbox placement test.' })

export type GetDeliverabilityTestReportRequestSchema = z.infer<
  typeof GetDeliverabilityTestReportRequestSchema
>

export const GetDomainDeliverabilityCampaignRequestSchema = z
  .object({})
  .meta({
    description:
      'Retrieve all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  })

export type GetDomainDeliverabilityCampaignRequestSchema = z.infer<
  typeof GetDomainDeliverabilityCampaignRequestSchema
>

export const GetDomainStatisticsReportRequestSchema = z
  .object({})
  .meta({ description: 'A request to obtain deliverability metrics for a domain.' })

export type GetDomainStatisticsReportRequestSchema = z.infer<
  typeof GetDomainStatisticsReportRequestSchema
>

export const GetEmailIdentityRequestSchema = z
  .object({})
  .meta({ description: 'A request to return details about an email identity.' })

export type GetEmailIdentityRequestSchema = z.infer<typeof GetEmailIdentityRequestSchema>

export const ListConfigurationSetsRequestSchema = z
  .object({})
  .meta({
    description:
      'A request to obtain a list of configuration sets for your Amazon Pinpoint account in the current AWS Region.',
  })

export type ListConfigurationSetsRequestSchema = z.infer<typeof ListConfigurationSetsRequestSchema>

export const ListDedicatedIpPoolsRequestSchema = z
  .object({})
  .meta({ description: 'A request to obtain a list of dedicated IP pools.' })

export type ListDedicatedIpPoolsRequestSchema = z.infer<typeof ListDedicatedIpPoolsRequestSchema>

export const ListDeliverabilityTestReportsRequestSchema = z
  .object({})
  .meta({
    description:
      "A request to list all of the predictive inbox placement tests that you've performed.",
  })

export type ListDeliverabilityTestReportsRequestSchema = z.infer<
  typeof ListDeliverabilityTestReportsRequestSchema
>

export const ListDomainDeliverabilityCampaignsRequestSchema = z
  .object({})
  .meta({
    description:
      'Retrieve deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard (<code>PutDeliverabilityDashboardOption</code> operation) for the domain.',
  })

export type ListDomainDeliverabilityCampaignsRequestSchema = z.infer<
  typeof ListDomainDeliverabilityCampaignsRequestSchema
>

export const ListEmailIdentitiesRequestSchema = z
  .object({})
  .meta({
    description:
      "A request to list all of the email identities associated with your Amazon Pinpoint account. This list includes identities that you've already verified, identities that are unverified, and identities that were verified in the past, but are no longer verified.",
  })

export type ListEmailIdentitiesRequestSchema = z.infer<typeof ListEmailIdentitiesRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const MessageTagListSchema = z
  .array(MessageTagSchema)
  .meta({ description: 'A list of message tags.' })

export type MessageTagListSchema = z.infer<typeof MessageTagListSchema>

export const PutAccountDedicatedIpWarmupAttributesRequestSchema = z
  .object({
    AutoWarmupEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon Pinpoint account in the current AWS Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to enable or disable the automatic IP address warm-up feature.' })

export type PutAccountDedicatedIpWarmupAttributesRequestSchema = z.infer<
  typeof PutAccountDedicatedIpWarmupAttributesRequestSchema
>

export const PutAccountSendingAttributesRequestSchema = z
  .object({
    SendingEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If AWS paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to change the ability of your account to send email.' })

export type PutAccountSendingAttributesRequestSchema = z.infer<
  typeof PutAccountSendingAttributesRequestSchema
>

export const SendingPoolNameSchema = z
  .string()
  .meta({
    description:
      'The name of the dedicated IP pool that you want to associate with the configuration set.',
  })

export type SendingPoolNameSchema = z.infer<typeof SendingPoolNameSchema>

export const PutConfigurationSetDeliveryOptionsRequestSchema = z
  .object({
    TlsPolicy: z
      .intersection(
        TlsPolicySchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
          }),
      )
      .exactOptional(),
    SendingPoolName: z
      .intersection(
        SendingPoolNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the dedicated IP pool that you want to associate with the configuration set.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to associate a configuration set with a dedicated IP pool.' })

export type PutConfigurationSetDeliveryOptionsRequestSchema = z.infer<
  typeof PutConfigurationSetDeliveryOptionsRequestSchema
>

export const PutConfigurationSetReputationOptionsRequestSchema = z
  .object({
    ReputationMetricsEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A request to enable or disable tracking of reputation metrics for a configuration set.',
  })

export type PutConfigurationSetReputationOptionsRequestSchema = z.infer<
  typeof PutConfigurationSetReputationOptionsRequestSchema
>

export const PutConfigurationSetSendingOptionsRequestSchema = z
  .object({
    SendingEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A request to enable or disable the ability of Amazon Pinpoint to send emails that use a specific configuration set.',
  })

export type PutConfigurationSetSendingOptionsRequestSchema = z.infer<
  typeof PutConfigurationSetSendingOptionsRequestSchema
>

export const PutConfigurationSetTrackingOptionsRequestSchema = z
  .object({
    CustomRedirectDomain: z
      .intersection(
        CustomRedirectDomainSchema,
        z
          .any()
          .meta({ description: 'The domain that you want to use to track open and click events.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A request to add a custom domain for tracking open and click events to a configuration set.',
  })

export type PutConfigurationSetTrackingOptionsRequestSchema = z.infer<
  typeof PutConfigurationSetTrackingOptionsRequestSchema
>

export const PutDedicatedIpInPoolRequestSchema = z
  .object({
    DestinationPoolName: z.intersection(
      PoolNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the IP pool that you want to add the dedicated IP address to. You have to specify an IP pool that already exists.',
        }),
    ),
  })
  .meta({ description: 'A request to move a dedicated IP address to a dedicated IP pool.' })

export type PutDedicatedIpInPoolRequestSchema = z.infer<typeof PutDedicatedIpInPoolRequestSchema>

export const PutDedicatedIpWarmupAttributesRequestSchema = z
  .object({
    WarmupPercentage: z.intersection(
      Percentage100WrapperSchema,
      z
        .any()
        .meta({
          description:
            'The warm-up percentage that you want to associate with the dedicated IP address.',
        }),
    ),
  })
  .meta({
    description:
      'A request to change the warm-up attributes for a dedicated IP address. This operation is useful when you want to resume the warm-up process for an existing IP address.',
  })

export type PutDedicatedIpWarmupAttributesRequestSchema = z.infer<
  typeof PutDedicatedIpWarmupAttributesRequestSchema
>

export const PutDeliverabilityDashboardOptionRequestSchema = z
  .object({
    DashboardEnabled: z.intersection(
      EnabledSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether to enable the Deliverability dashboard for your Amazon Pinpoint account. To enable the dashboard, set this value to <code>true</code>.',
        }),
    ),
    SubscribedDomains: z
      .intersection(
        DomainDeliverabilityTrackingOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects, one for each verified domain that you use to send email and enabled the Deliverability dashboard for.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Enable or disable the Deliverability dashboard for your Amazon Pinpoint account. When you enable the Deliverability dashboard, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon Pinpoint. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon Pinpoint. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
  })

export type PutDeliverabilityDashboardOptionRequestSchema = z.infer<
  typeof PutDeliverabilityDashboardOptionRequestSchema
>

export const PutEmailIdentityDkimAttributesRequestSchema = z
  .object({
    SigningEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              "<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that Amazon Pinpoint sends from the identity are DKIM-signed. When you set this value to <code>false</code>, then the messages that Amazon Pinpoint sends from the identity aren't DKIM-signed.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A request to enable or disable DKIM signing of email that you send from an email identity.',
  })

export type PutEmailIdentityDkimAttributesRequestSchema = z.infer<
  typeof PutEmailIdentityDkimAttributesRequestSchema
>

export const PutEmailIdentityFeedbackAttributesRequestSchema = z
  .object({
    EmailForwardingEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, Amazon Pinpoint sends you email notifications when bounce or complaint events occur. Amazon Pinpoint sends this notification to the address that you specified in the Return-Path header of the original email.</p> <p>When you set this value to <code>false</code>, Amazon Pinpoint sends notifications through other mechanisms, such as by notifying an Amazon SNS topic or another event destination. You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications, Amazon Pinpoint sends an email notification when these events occur (even if this setting is disabled).</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A request to set the attributes that control how bounce and complaint events are processed.',
  })

export type PutEmailIdentityFeedbackAttributesRequestSchema = z.infer<
  typeof PutEmailIdentityFeedbackAttributesRequestSchema
>

export const PutEmailIdentityMailFromAttributesRequestSchema = z
  .object({
    MailFromDomain: z
      .intersection(
        MailFromDomainNameSchema,
        z
          .any()
          .meta({
            description:
              '<p> The custom MAIL FROM domain that you want the verified identity to use. The MAIL FROM domain must meet the following criteria:</p> <ul> <li> <p>It has to be a subdomain of the verified identity.</p> </li> <li> <p>It can\'t be used to receive email.</p> </li> <li> <p>It can\'t be used in a "From" address if the MAIL FROM domain is a destination for feedback forwarding emails.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    BehaviorOnMxFailure: z
      .intersection(
        BehaviorOnMxFailureSchema,
        z
          .any()
          .meta({
            description:
              "<p>The action that you want Amazon Pinpoint to take if it can't read the required MX record when you send an email. When you set this value to <code>UseDefaultValue</code>, Amazon Pinpoint uses <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, Amazon Pinpoint returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A request to configure the custom MAIL FROM domain for a verified identity.',
  })

export type PutEmailIdentityMailFromAttributesRequestSchema = z.infer<
  typeof PutEmailIdentityMailFromAttributesRequestSchema
>

export const SendEmailRequestSchema = z
  .object({
    FromEmailAddress: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description:
              'The email address that you want to use as the "From" address for the email. The address that you specify has to be verified. ',
          }),
      )
      .exactOptional(),
    Destination: z.intersection(
      DestinationSchema,
      z.any().meta({ description: 'An object that contains the recipients of the email message.' }),
    ),
    ReplyToAddresses: z
      .intersection(
        EmailAddressListSchema,
        z
          .any()
          .meta({
            description:
              'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
          }),
      )
      .exactOptional(),
    FeedbackForwardingEmailAddress: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description:
              'The address that Amazon Pinpoint should send bounce and complaint notifications to.',
          }),
      )
      .exactOptional(),
    Content: z.intersection(
      EmailContentSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains the body of the message. You can send either a Simple message or a Raw message.',
        }),
    ),
    EmailTags: z
      .intersection(
        MessageTagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags, in the form of name/value pairs, to apply to an email that you send using the <code>SendEmail</code> operation. Tags correspond to characteristics of the email that you define, so that you can publish email sending events. ',
          }),
      )
      .exactOptional(),
    ConfigurationSetName: z
      .intersection(
        ConfigurationSetNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the configuration set that you want to use when sending the email.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to send an email message.' })

export type SendEmailRequestSchema = z.infer<typeof SendEmailRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource that you want to add one or more tags to.',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'A list of the tags that you want to add to the resource. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
      }),
  ),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const UpdateConfigurationSetEventDestinationRequestSchema = z
  .object({
    EventDestination: z.intersection(
      EventDestinationDefinitionSchema,
      z.any().meta({ description: 'An object that defines the event destination.' }),
    ),
  })
  .meta({
    description:
      'A request to change the settings for an event destination for a configuration set.',
  })

export type UpdateConfigurationSetEventDestinationRequestSchema = z.infer<
  typeof UpdateConfigurationSetEventDestinationRequestSchema
>

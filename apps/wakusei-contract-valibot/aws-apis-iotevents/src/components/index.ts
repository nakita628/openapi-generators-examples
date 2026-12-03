import * as v from 'valibot'

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampSchema = v.InferOutput<typeof TimestampSchema>

export const AlarmModelArnSchema = v.string()

export type AlarmModelArnSchema = v.InferOutput<typeof AlarmModelArnSchema>

export const AlarmModelVersionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type AlarmModelVersionSchema = v.InferOutput<typeof AlarmModelVersionSchema>

export const AlarmModelVersionStatusSchema = v.picklist([
  'ACTIVE',
  'ACTIVATING',
  'INACTIVE',
  'FAILED',
])

export type AlarmModelVersionStatusSchema = v.InferOutput<typeof AlarmModelVersionStatusSchema>

export const CreateAlarmModelResponseSchema = v.partial(
  v.object({
    creationTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The time the alarm model was created, in the Unix epoch format.'),
      ),
    ]),
    alarmModelArn: v.intersect([
      AlarmModelArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    alarmModelVersion: v.intersect([
      AlarmModelVersionSchema,
      v.pipe(v.any(), v.description('The version of the alarm model.')),
    ]),
    lastUpdateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The time the alarm model was last updated, in the Unix epoch format.'),
      ),
    ]),
    status: v.intersect([
      AlarmModelVersionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
)

export type CreateAlarmModelResponseSchema = v.InferOutput<typeof CreateAlarmModelResponseSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description("The tag's key."))]),
    value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description("The tag's value."))]),
  }),
  v.description('Metadata that can be used to manage the resource.'),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const InputPropertySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))

export type InputPropertySchema = v.InferOutput<typeof InputPropertySchema>

export const ComparisonOperatorSchema = v.picklist([
  'GREATER',
  'GREATER_OR_EQUAL',
  'LESS',
  'LESS_OR_EQUAL',
  'EQUAL',
  'NOT_EQUAL',
])

export type ComparisonOperatorSchema = v.InferOutput<typeof ComparisonOperatorSchema>

export const ThresholdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))

export type ThresholdSchema = v.InferOutput<typeof ThresholdSchema>

export const SimpleRuleSchema = v.pipe(
  v.object({
    inputProperty: v.intersect([
      InputPropertySchema,
      v.pipe(
        v.any(),
        v.description(
          'The value on the left side of the comparison operator. You can specify an AWS IoT Events input attribute as an input property.',
        ),
      ),
    ]),
    comparisonOperator: v.intersect([
      ComparisonOperatorSchema,
      v.pipe(v.any(), v.description('The comparison operator.')),
    ]),
    threshold: v.intersect([
      ThresholdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value on the right side of the comparison operator. You can enter a number or specify an AWS IoT Events input attribute.',
        ),
      ),
    ]),
  }),
  v.description(
    'A rule that compares an input property value to a threshold value with a comparison operator.',
  ),
)

export type SimpleRuleSchema = v.InferOutput<typeof SimpleRuleSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type AmazonResourceNameSchema = v.InferOutput<typeof AmazonResourceNameSchema>

export const ContentExpressionSchema = v.pipe(v.string(), v.minCodePoints(1))

export type ContentExpressionSchema = v.InferOutput<typeof ContentExpressionSchema>

export const PayloadTypeSchema = v.picklist(['STRING', 'JSON'])

export type PayloadTypeSchema = v.InferOutput<typeof PayloadTypeSchema>

export const PayloadSchema = v.pipe(
  v.object({
    contentExpression: v.intersect([
      ContentExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          "The content of the payload. You can use a string expression that includes quoted strings (<code>'&lt;string&gt;'</code>), variables (<code>$variable.&lt;variable-name&gt;</code>), input values (<code>$input.&lt;input-name&gt;.&lt;path-to-datum&gt;</code>), string concatenations, and quoted strings that contain <code>${}</code> as the content. The recommended maximum size of a content expression is 1 KB.",
        ),
      ),
    ]),
    type: v.intersect([
      PayloadTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value of the payload type can be either <code>STRING</code> or <code>JSON</code>.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Information needed to configure the payload.</p> <p>By default, AWS IoT Events generates a standard payload in JSON for any action. This action payload contains all attribute-value pairs that have the information about the detector model instance and the event triggered the action. To configure the action payload, you can use <code>contentExpression</code>.</p>',
  ),
)

export type PayloadSchema = v.InferOutput<typeof PayloadSchema>

export const LambdaActionSchema = v.pipe(
  v.object({
    functionArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('The ARN of the Lambda function that is executed.')),
    ]),
    payload: v.optional(
      v.intersect([
        PayloadSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can configure the action payload when you send a message to a Lambda function.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Calls a Lambda function, passing in information about the detector model instance and the event that triggered the action.',
  ),
)

export type LambdaActionSchema = v.InferOutput<typeof LambdaActionSchema>

export const NotificationTargetActionsSchema = v.pipe(
  v.partial(v.object({ lambdaAction: LambdaActionSchema })),
  v.description(
    'Specifies an AWS Lambda function to manage alarm notifications. You can create one or use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">AWS Lambda function provided by AWS IoT Events</a>.',
  ),
)

export type NotificationTargetActionsSchema = v.InferOutput<typeof NotificationTargetActionsSchema>

export const SMSSenderIdSchema = v.string()

export type SMSSenderIdSchema = v.InferOutput<typeof SMSSenderIdSchema>

export const NotificationAdditionalMessageSchema = v.string()

export type NotificationAdditionalMessageSchema = v.InferOutput<
  typeof NotificationAdditionalMessageSchema
>

export const IdentityStoreIdSchema = v.string()

export type IdentityStoreIdSchema = v.InferOutput<typeof IdentityStoreIdSchema>

export const SSOReferenceIdSchema = v.string()

export type SSOReferenceIdSchema = v.InferOutput<typeof SSOReferenceIdSchema>

export const SSOIdentitySchema = v.pipe(
  v.object({
    identityStoreId: v.intersect([
      IdentityStoreIdSchema,
      v.pipe(v.any(), v.description('The ID of the AWS SSO identity store.')),
    ]),
    userId: v.optional(
      v.intersect([SSOReferenceIdSchema, v.pipe(v.any(), v.description('The user ID.'))]),
    ),
  }),
  v.description(
    'Contains information about your identity source in AWS Single Sign-On. For more information, see the <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html">AWS Single Sign-On User Guide</a>.',
  ),
)

export type SSOIdentitySchema = v.InferOutput<typeof SSOIdentitySchema>

export const RecipientDetailSchema = v.pipe(
  v.partial(
    v.object({
      ssoIdentity: v.intersect([
        SSOIdentitySchema,
        v.pipe(
          v.any(),
          v.description('The AWS Single Sign-On (AWS SSO) authentication information.'),
        ),
      ]),
    }),
  ),
  v.description('The information that identifies the recipient.'),
)

export type RecipientDetailSchema = v.InferOutput<typeof RecipientDetailSchema>

export const RecipientDetailsSchema = v.pipe(v.array(RecipientDetailSchema), v.minLength(1))

export type RecipientDetailsSchema = v.InferOutput<typeof RecipientDetailsSchema>

export const SMSConfigurationSchema = v.pipe(
  v.object({
    senderId: v.optional(
      v.intersect([SMSSenderIdSchema, v.pipe(v.any(), v.description('The sender ID.'))]),
    ),
    additionalMessage: v.optional(
      v.intersect([
        NotificationAdditionalMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message that you want to send. The message can be up to 200 characters.',
          ),
        ),
      ]),
    ),
    recipients: v.intersect([
      RecipientDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies one or more recipients who receive the message.</p> <important> <p>You must <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/addusers.html">add the users that receive SMS messages to your AWS SSO store</a>.</p> </important>',
        ),
      ),
    ]),
  }),
  v.description('Contains the configuration information of SMS notifications.'),
)

export type SMSConfigurationSchema = v.InferOutput<typeof SMSConfigurationSchema>

export const SMSConfigurationsSchema = v.pipe(v.array(SMSConfigurationSchema), v.minLength(1))

export type SMSConfigurationsSchema = v.InferOutput<typeof SMSConfigurationsSchema>

export const FromEmailSchema = v.string()

export type FromEmailSchema = v.InferOutput<typeof FromEmailSchema>

export const EmailSubjectSchema = v.string()

export type EmailSubjectSchema = v.InferOutput<typeof EmailSubjectSchema>

export const EmailContentSchema = v.pipe(
  v.partial(
    v.object({
      subject: v.intersect([
        EmailSubjectSchema,
        v.pipe(v.any(), v.description('The subject of the email.')),
      ]),
      additionalMessage: v.intersect([
        NotificationAdditionalMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message that you want to send. The message can be up to 200 characters.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the subject and message of an email.'),
)

export type EmailContentSchema = v.InferOutput<typeof EmailContentSchema>

export const EmailRecipientsSchema = v.pipe(
  v.partial(
    v.object({
      to: v.intersect([
        RecipientDetailsSchema,
        v.pipe(v.any(), v.description('Specifies one or more recipients who receive the email.')),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the information of one or more recipients who receive the emails.</p> <important> <p>You must <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/addusers.html">add the users that receive emails to your AWS SSO store</a>.</p> </important>',
  ),
)

export type EmailRecipientsSchema = v.InferOutput<typeof EmailRecipientsSchema>

export const EmailConfigurationSchema = v.pipe(
  v.object({
    from: v.intersect([
      FromEmailSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The email address that sends emails.</p> <important> <p>If you use the AWS IoT Events managed AWS Lambda function to manage your emails, you must <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">verify the email address that sends emails in Amazon SES</a>.</p> </important>',
        ),
      ),
    ]),
    content: v.optional(
      v.intersect([
        EmailContentSchema,
        v.pipe(v.any(), v.description('Contains the subject and message of an email.')),
      ]),
    ),
    recipients: v.intersect([
      EmailRecipientsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Contains the information of one or more recipients who receive the emails.</p> <important> <p>You must <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/addusers.html">add the users that receive emails to your AWS SSO store</a>.</p> </important>',
        ),
      ),
    ]),
  }),
  v.description('Contains the configuration information of email notifications.'),
)

export type EmailConfigurationSchema = v.InferOutput<typeof EmailConfigurationSchema>

export const EmailConfigurationsSchema = v.pipe(v.array(EmailConfigurationSchema), v.minLength(1))

export type EmailConfigurationsSchema = v.InferOutput<typeof EmailConfigurationsSchema>

export const NotificationActionSchema = v.pipe(
  v.object({
    action: v.intersect([
      NotificationTargetActionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies an AWS Lambda function to manage alarm notifications. You can create one or use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">AWS Lambda function provided by AWS IoT Events</a>.',
        ),
      ),
    ]),
    smsConfigurations: v.optional(
      v.intersect([
        SMSConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description('Contains the configuration information of SMS notifications.'),
        ),
      ]),
    ),
    emailConfigurations: v.optional(
      v.intersect([
        EmailConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description('Contains the configuration information of email notifications.'),
        ),
      ]),
    ),
  }),
  v.description(
    'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
  ),
)

export type NotificationActionSchema = v.InferOutput<typeof NotificationActionSchema>

export const NotificationActionsSchema = v.pipe(v.array(NotificationActionSchema), v.minLength(1))

export type NotificationActionsSchema = v.InferOutput<typeof NotificationActionsSchema>

export const SNSTopicPublishActionSchema = v.pipe(
  v.object({
    targetArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('The ARN of the Amazon SNS target where the message is sent.')),
    ]),
    payload: v.optional(
      v.intersect([
        PayloadSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can configure the action payload when you send a message as an Amazon SNS push notification.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information required to publish the Amazon SNS message.'),
)

export type SNSTopicPublishActionSchema = v.InferOutput<typeof SNSTopicPublishActionSchema>

export const MQTTTopicSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type MQTTTopicSchema = v.InferOutput<typeof MQTTTopicSchema>

export const IotTopicPublishActionSchema = v.pipe(
  v.object({
    mqttTopic: v.intersect([
      MQTTTopicSchema,
      v.pipe(
        v.any(),
        v.description(
          'The MQTT topic of the message. You can use a string expression that includes variables (<code>$variable.&lt;variable-name&gt;</code>) and input values (<code>$input.&lt;input-name&gt;.&lt;path-to-datum&gt;</code>) as the topic string.',
        ),
      ),
    ]),
    payload: v.optional(
      v.intersect([
        PayloadSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can configure the action payload when you publish a message to an AWS IoT Core topic.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Information required to publish the MQTT message through the AWS IoT message broker.',
  ),
)

export type IotTopicPublishActionSchema = v.InferOutput<typeof IotTopicPublishActionSchema>

export const InputNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type InputNameSchema = v.InferOutput<typeof InputNameSchema>

export const IotEventsActionSchema = v.pipe(
  v.object({
    inputName: v.intersect([
      InputNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the AWS IoT Events input where the data is sent.'),
      ),
    ]),
    payload: v.optional(
      v.intersect([
        PayloadSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can configure the action payload when you send a message to an AWS IoT Events input.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Sends an AWS IoT Events input, passing in information about the detector model instance and the event that triggered the action.',
  ),
)

export type IotEventsActionSchema = v.InferOutput<typeof IotEventsActionSchema>

export const QueueUrlSchema = v.string()

export type QueueUrlSchema = v.InferOutput<typeof QueueUrlSchema>

export const UseBase64Schema = v.boolean()

export type UseBase64Schema = v.InferOutput<typeof UseBase64Schema>

export const SqsActionSchema = v.pipe(
  v.object({
    queueUrl: v.intersect([
      QueueUrlSchema,
      v.pipe(v.any(), v.description('The URL of the SQS queue where the data is written.')),
    ]),
    useBase64: v.optional(
      v.intersect([
        UseBase64Schema,
        v.pipe(
          v.any(),
          v.description(
            'Set this to TRUE if you want the data to be base-64 encoded before it is written to the queue. Otherwise, set this to FALSE.',
          ),
        ),
      ]),
    ),
    payload: v.optional(
      v.intersect([
        PayloadSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can configure the action payload when you send a message to an Amazon SQS queue.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Sends information about the detector model instance and the event that triggered the action to an Amazon SQS queue.',
  ),
)

export type SqsActionSchema = v.InferOutput<typeof SqsActionSchema>

export const DeliveryStreamNameSchema = v.string()

export type DeliveryStreamNameSchema = v.InferOutput<typeof DeliveryStreamNameSchema>

export const FirehoseSeparatorSchema = v.pipe(v.string(), v.regex(/([\n\t])|(\r\n)|(,)/))

export type FirehoseSeparatorSchema = v.InferOutput<typeof FirehoseSeparatorSchema>

export const FirehoseActionSchema = v.pipe(
  v.object({
    deliveryStreamName: v.intersect([
      DeliveryStreamNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Kinesis Data Firehose delivery stream where the data is written.',
        ),
      ),
    ]),
    separator: v.optional(
      v.intersect([
        FirehoseSeparatorSchema,
        v.pipe(
          v.any(),
          v.description(
            "A character separator that is used to separate records written to the Kinesis Data Firehose delivery stream. Valid values are: '\\n' (newline), '\\t' (tab), '\\r\\n' (Windows newline), ',' (comma).",
          ),
        ),
      ]),
    ),
    payload: v.optional(
      v.intersect([
        PayloadSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can configure the action payload when you send a message to an Amazon Kinesis Data Firehose delivery stream.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Sends information about the detector model instance and the event that triggered the action to an Amazon Kinesis Data Firehose delivery stream.',
  ),
)

export type FirehoseActionSchema = v.InferOutput<typeof FirehoseActionSchema>

export const DynamoKeyTypeSchema = v.string()

export type DynamoKeyTypeSchema = v.InferOutput<typeof DynamoKeyTypeSchema>

export const DynamoKeyFieldSchema = v.string()

export type DynamoKeyFieldSchema = v.InferOutput<typeof DynamoKeyFieldSchema>

export const DynamoKeyValueSchema = v.string()

export type DynamoKeyValueSchema = v.InferOutput<typeof DynamoKeyValueSchema>

export const DynamoOperationSchema = v.string()

export type DynamoOperationSchema = v.InferOutput<typeof DynamoOperationSchema>

export const DynamoTableNameSchema = v.string()

export type DynamoTableNameSchema = v.InferOutput<typeof DynamoTableNameSchema>

export const DynamoDBActionSchema = v.pipe(
  v.object({
    hashKeyType: v.optional(
      v.intersect([
        DynamoKeyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The data type for the hash key (also called the partition key). You can specify the following values:</p> <ul> <li> <p> <code>'STRING'</code> - The hash key is a string.</p> </li> <li> <p> <code>'NUMBER'</code> - The hash key is a number.</p> </li> </ul> <p>If you don't specify <code>hashKeyType</code>, the default value is <code>'STRING'</code>.</p>",
          ),
        ),
      ]),
    ),
    hashKeyField: v.intersect([
      DynamoKeyFieldSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the hash key (also called the partition key). The <code>hashKeyField</code> value must match the partition key of the target DynamoDB table.',
        ),
      ),
    ]),
    hashKeyValue: v.intersect([
      DynamoKeyValueSchema,
      v.pipe(v.any(), v.description('The value of the hash key (also called the partition key).')),
    ]),
    rangeKeyType: v.optional(
      v.intersect([
        DynamoKeyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The data type for the range key (also called the sort key), You can specify the following values:</p> <ul> <li> <p> <code>'STRING'</code> - The range key is a string.</p> </li> <li> <p> <code>'NUMBER'</code> - The range key is number.</p> </li> </ul> <p>If you don't specify <code>rangeKeyField</code>, the default value is <code>'STRING'</code>.</p>",
          ),
        ),
      ]),
    ),
    rangeKeyField: v.optional(
      v.intersect([
        DynamoKeyFieldSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the range key (also called the sort key). The <code>rangeKeyField</code> value must match the sort key of the target DynamoDB table. ',
          ),
        ),
      ]),
    ),
    rangeKeyValue: v.optional(
      v.intersect([
        DynamoKeyValueSchema,
        v.pipe(v.any(), v.description('The value of the range key (also called the sort key).')),
      ]),
    ),
    operation: v.optional(
      v.intersect([
        DynamoOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of operation to perform. You can specify the following values: </p> <ul> <li> <p> <code>'INSERT'</code> - Insert data as a new item into the DynamoDB table. This item uses the specified hash key as a partition key. If you specified a range key, the item uses the range key as a sort key.</p> </li> <li> <p> <code>'UPDATE'</code> - Update an existing item of the DynamoDB table with new data. This item's partition key must match the specified hash key. If you specified a range key, the range key must match the item's sort key.</p> </li> <li> <p> <code>'DELETE'</code> - Delete an existing item of the DynamoDB table. This item's partition key must match the specified hash key. If you specified a range key, the range key must match the item's sort key.</p> </li> </ul> <p>If you don't specify this parameter, AWS IoT Events triggers the <code>'INSERT'</code> operation.</p>",
          ),
        ),
      ]),
    ),
    payloadField: v.optional(
      v.intersect([
        DynamoKeyFieldSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the DynamoDB column that receives the action payload.</p> <p>If you don't specify this parameter, the name of the DynamoDB column is <code>payload</code>.</p>",
          ),
        ),
      ]),
    ),
    tableName: v.intersect([
      DynamoTableNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the DynamoDB table. The <code>tableName</code> value must match the table name of the target DynamoDB table. ',
        ),
      ),
    ]),
    payload: v.optional(PayloadSchema),
  }),
  v.description(
    '<p>Defines an action to write to the Amazon DynamoDB table that you created. The standard action payload contains all the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. One column of the DynamoDB table receives all attribute-value pairs in the payload that you specify.</p> <p>You must use expressions for all parameters in <code>DynamoDBAction</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>hashKeyType</code> parameter can be <code>\'STRING\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>hashKeyField</code> parameter can be <code>$input.GreenhouseInput.name</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>hashKeyValue</code> parameter uses a substitution template. </p> <p> <code>\'${$input.GreenhouseInput.temperature * 6 / 5 + 32} in Fahrenheit\'</code> </p> </li> <li> <p>For a string concatenation, you must use <code>+</code>. A string concatenation can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>tableName</code> parameter uses a string concatenation. </p> <p> <code>\'GreenhouseTemperatureTable \' + $input.GreenhouseInput.date</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>If the defined payload type is a string, <code>DynamoDBAction</code> writes non-JSON data to the DynamoDB table as binary data. The DynamoDB console displays the data as Base64-encoded text. The value for the <code>payloadField</code> parameter is <code>&lt;payload-field&gt;_raw</code>.</p>',
  ),
)

export type DynamoDBActionSchema = v.InferOutput<typeof DynamoDBActionSchema>

export const DynamoDBv2ActionSchema = v.pipe(
  v.object({
    tableName: v.intersect([
      DynamoTableNameSchema,
      v.pipe(v.any(), v.description('The name of the DynamoDB table.')),
    ]),
    payload: v.optional(PayloadSchema),
  }),
  v.description(
    '<p>Defines an action to write to the Amazon DynamoDB table that you created. The default action payload contains all the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. A separate column of the DynamoDB table receives one attribute-value pair in the payload that you specify.</p> <p>You must use expressions for all parameters in <code>DynamoDBv2Action</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>tableName</code> parameter can be <code>\'GreenhouseTemperatureTable\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>tableName</code> parameter can be <code>$variable.ddbtableName</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>contentExpression</code> parameter in <code>Payload</code> uses a substitution template. </p> <p> <code>\'{\\"sensorID\\": \\"${$input.GreenhouseInput.sensor_id}\\", \\"temperature\\": \\"${$input.GreenhouseInput.temperature * 9 / 5 + 32}\\"}\'</code> </p> </li> <li> <p>For a string concatenation, you must use <code>+</code>. A string concatenation can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>tableName</code> parameter uses a string concatenation. </p> <p> <code>\'GreenhouseTemperatureTable \' + $input.GreenhouseInput.date</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>The value for the <code>type</code> parameter in <code>Payload</code> must be <code>JSON</code>.</p>',
  ),
)

export type DynamoDBv2ActionSchema = v.InferOutput<typeof DynamoDBv2ActionSchema>

export const AssetPropertyEntryIdSchema = v.string()

export type AssetPropertyEntryIdSchema = v.InferOutput<typeof AssetPropertyEntryIdSchema>

export const AssetIdSchema = v.string()

export type AssetIdSchema = v.InferOutput<typeof AssetIdSchema>

export const AssetPropertyIdSchema = v.string()

export type AssetPropertyIdSchema = v.InferOutput<typeof AssetPropertyIdSchema>

export const AssetPropertyAliasSchema = v.string()

export type AssetPropertyAliasSchema = v.InferOutput<typeof AssetPropertyAliasSchema>

export const AssetPropertyStringValueSchema = v.string()

export type AssetPropertyStringValueSchema = v.InferOutput<typeof AssetPropertyStringValueSchema>

export const AssetPropertyIntegerValueSchema = v.string()

export type AssetPropertyIntegerValueSchema = v.InferOutput<typeof AssetPropertyIntegerValueSchema>

export const AssetPropertyDoubleValueSchema = v.string()

export type AssetPropertyDoubleValueSchema = v.InferOutput<typeof AssetPropertyDoubleValueSchema>

export const AssetPropertyBooleanValueSchema = v.string()

export type AssetPropertyBooleanValueSchema = v.InferOutput<typeof AssetPropertyBooleanValueSchema>

export const AssetPropertyVariantSchema = v.pipe(
  v.partial(
    v.object({
      stringValue: v.intersect([
        AssetPropertyStringValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The asset property value is a string. You must use an expression, and the evaluated result should be a string.',
          ),
        ),
      ]),
      integerValue: v.intersect([
        AssetPropertyIntegerValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The asset property value is an integer. You must use an expression, and the evaluated result should be an integer.',
          ),
        ),
      ]),
      doubleValue: v.intersect([
        AssetPropertyDoubleValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The asset property value is a double. You must use an expression, and the evaluated result should be a double.',
          ),
        ),
      ]),
      booleanValue: v.intersect([
        AssetPropertyBooleanValueSchema,
        v.pipe(
          v.any(),
          v.description(
            "The asset property value is a Boolean value that must be <code>'TRUE'</code> or <code>'FALSE'</code>. You must use an expression, and the evaluated result should be a Boolean value.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A structure that contains an asset property value. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_Variant.html">Variant</a> in the <i>AWS IoT SiteWise API Reference</i>.</p> <p>You must use expressions for all parameters in <code>AssetPropertyVariant</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>integerValue</code> parameter can be <code>\'100\'</code>.</p> </li> <li> <p>For references, you must specify either variables or parameters. For example, the value for the <code>booleanValue</code> parameter can be <code>$variable.offline</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates. </p> <p>In the following example, the value for the <code>doubleValue</code> parameter uses a substitution template. </p> <p> <code>\'${$input.TemperatureInput.sensorData.temperature * 6 / 5 + 32}\'</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You must specify one of the following value types, depending on the <code>dataType</code> of the specified asset property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_AssetProperty.html">AssetProperty</a> in the <i>AWS IoT SiteWise API Reference</i>.</p>',
  ),
)

export type AssetPropertyVariantSchema = v.InferOutput<typeof AssetPropertyVariantSchema>

export const AssetPropertyTimeInSecondsSchema = v.string()

export type AssetPropertyTimeInSecondsSchema = v.InferOutput<
  typeof AssetPropertyTimeInSecondsSchema
>

export const AssetPropertyOffsetInNanosSchema = v.string()

export type AssetPropertyOffsetInNanosSchema = v.InferOutput<
  typeof AssetPropertyOffsetInNanosSchema
>

export const AssetPropertyTimestampSchema = v.pipe(
  v.object({
    timeInSeconds: v.intersect([
      AssetPropertyTimeInSecondsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp, in seconds, in the Unix epoch format. The valid range is between 1-31556889864403199.',
        ),
      ),
    ]),
    offsetInNanos: v.optional(
      v.intersect([
        AssetPropertyOffsetInNanosSchema,
        v.pipe(
          v.any(),
          v.description(
            'The nanosecond offset converted from <code>timeInSeconds</code>. The valid range is between 0-999999999.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A structure that contains timestamp information. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_TimeInNanos.html">TimeInNanos</a> in the <i>AWS IoT SiteWise API Reference</i>.</p> <p>You must use expressions for all parameters in <code>AssetPropertyTimestamp</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>timeInSeconds</code> parameter can be <code>\'1586400675\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>offsetInNanos</code> parameter can be <code>$variable.time</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>timeInSeconds</code> parameter uses a substitution template.</p> <p> <code>\'${$input.TemperatureInput.sensorData.timestamp / 1000}\'</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
  ),
)

export type AssetPropertyTimestampSchema = v.InferOutput<typeof AssetPropertyTimestampSchema>

export const AssetPropertyQualitySchema = v.string()

export type AssetPropertyQualitySchema = v.InferOutput<typeof AssetPropertyQualitySchema>

export const AssetPropertyValueSchema = v.pipe(
  v.partial(
    v.object({
      value: v.intersect([
        AssetPropertyVariantSchema,
        v.pipe(v.any(), v.description('The value to send to an asset property.')),
      ]),
      timestamp: v.intersect([
        AssetPropertyTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp associated with the asset property value. The default is the current event time.',
          ),
        ),
      ]),
      quality: v.intersect([
        AssetPropertyQualitySchema,
        v.pipe(
          v.any(),
          v.description(
            "The quality of the asset property value. The value must be <code>'GOOD'</code>, <code>'BAD'</code>, or <code>'UNCERTAIN'</code>.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A structure that contains value information. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_AssetPropertyValue.html">AssetPropertyValue</a> in the <i>AWS IoT SiteWise API Reference</i>.</p> <p>You must use expressions for all parameters in <code>AssetPropertyValue</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>quality</code> parameter can be <code>\'GOOD\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>quality</code> parameter can be <code>$input.TemperatureInput.sensorData.quality</code>.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
  ),
)

export type AssetPropertyValueSchema = v.InferOutput<typeof AssetPropertyValueSchema>

export const IotSiteWiseActionSchema = v.pipe(
  v.partial(
    v.object({
      entryId: v.intersect([
        AssetPropertyEntryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for this entry. You can use the entry ID to track which data entry causes an error in case of failure. The default is a new unique identifier.',
          ),
        ),
      ]),
      assetId: v.intersect([
        AssetIdSchema,
        v.pipe(v.any(), v.description('The ID of the asset that has the specified property.')),
      ]),
      propertyId: v.intersect([
        AssetPropertyIdSchema,
        v.pipe(v.any(), v.description('The ID of the asset property.')),
      ]),
      propertyAlias: v.intersect([
        AssetPropertyAliasSchema,
        v.pipe(v.any(), v.description('The alias of the asset property.')),
      ]),
      propertyValue: v.intersect([
        AssetPropertyValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value to send to the asset property. This value contains timestamp, quality, and value (TQV) information. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Sends information about the detector model instance and the event that triggered the action to a specified asset property in AWS IoT SiteWise.</p> <p>You must use expressions for all parameters in <code>IotSiteWiseAction</code>. The expressions accept literals, operators, functions, references, and substitutions templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>propertyAlias</code> parameter can be <code>\'/company/windfarm/3/turbine/7/temperature\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>assetId</code> parameter can be <code>$input.TurbineInput.assetId1</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>propertyAlias</code> parameter uses a substitution template. </p> <p> <code>\'company/windfarm/${$input.TemperatureInput.sensorData.windfarmID}/turbine/ ${$input.TemperatureInput.sensorData.turbineID}/temperature\'</code> </p> </li> </ul> <p>You must specify either <code>propertyAlias</code> or both <code>assetId</code> and <code>propertyId</code> to identify the target asset property in AWS IoT SiteWise.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
  ),
)

export type IotSiteWiseActionSchema = v.InferOutput<typeof IotSiteWiseActionSchema>

export const AlarmActionSchema = v.pipe(
  v.partial(
    v.object({
      sns: SNSTopicPublishActionSchema,
      iotTopicPublish: IotTopicPublishActionSchema,
      lambda: LambdaActionSchema,
      iotEvents: IotEventsActionSchema,
      sqs: SqsActionSchema,
      firehose: FirehoseActionSchema,
      dynamoDB: DynamoDBActionSchema,
      dynamoDBv2: DynamoDBv2ActionSchema,
      iotSiteWise: IotSiteWiseActionSchema,
    }),
  ),
  v.description(
    'Specifies one of the following actions to receive notifications when the alarm state changes.',
  ),
)

export type AlarmActionSchema = v.InferOutput<typeof AlarmActionSchema>

export const AlarmActionsSchema = v.array(AlarmActionSchema)

export type AlarmActionsSchema = v.InferOutput<typeof AlarmActionsSchema>

export const DisabledOnInitializationSchema = v.boolean()

export type DisabledOnInitializationSchema = v.InferOutput<typeof DisabledOnInitializationSchema>

export const InitializationConfigurationSchema = v.pipe(
  v.object({
    disabledOnInitialization: v.intersect([
      DisabledOnInitializationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value must be <code>TRUE</code> or <code>FALSE</code>. If <code>FALSE</code>, all alarm instances created based on the alarm model are activated. The default value is <code>TRUE</code>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
  ),
)

export type InitializationConfigurationSchema = v.InferOutput<
  typeof InitializationConfigurationSchema
>

export const AcknowledgeFlowEnabledSchema = v.boolean()

export type AcknowledgeFlowEnabledSchema = v.InferOutput<typeof AcknowledgeFlowEnabledSchema>

export const AcknowledgeFlowSchema = v.pipe(
  v.object({
    enabled: v.intersect([
      AcknowledgeFlowEnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          "The value must be <code>TRUE</code> or <code>FALSE</code>. If <code>TRUE</code>, you receive a notification when the alarm state changes. You must choose to acknowledge the notification before the alarm state can return to <code>NORMAL</code>. If <code>FALSE</code>, you won't receive notifications. The alarm automatically changes to the <code>NORMAL</code> state when the input property value returns to the specified range.",
        ),
      ),
    ]),
  }),
  v.description('Specifies whether to get notified for alarm state changes.'),
)

export type AcknowledgeFlowSchema = v.InferOutput<typeof AcknowledgeFlowSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestExceptionSchema = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const ResourceInUseExceptionSchema = v.any()

export type ResourceInUseExceptionSchema = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = v.any()

export type ResourceAlreadyExistsExceptionSchema = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededExceptionSchema = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingExceptionSchema = v.InferOutput<typeof ThrottlingExceptionSchema>

export const InternalFailureExceptionSchema = v.any()

export type InternalFailureExceptionSchema = v.InferOutput<typeof InternalFailureExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableExceptionSchema = v.InferOutput<
  typeof ServiceUnavailableExceptionSchema
>

export const DetectorModelNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type DetectorModelNameSchema = v.InferOutput<typeof DetectorModelNameSchema>

export const DetectorModelVersionSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type DetectorModelVersionSchema = v.InferOutput<typeof DetectorModelVersionSchema>

export const DetectorModelDescriptionSchema = v.pipe(v.string(), v.maxCodePoints(128))

export type DetectorModelDescriptionSchema = v.InferOutput<typeof DetectorModelDescriptionSchema>

export const DetectorModelArnSchema = v.string()

export type DetectorModelArnSchema = v.InferOutput<typeof DetectorModelArnSchema>

export const DetectorModelVersionStatusSchema = v.picklist([
  'ACTIVE',
  'ACTIVATING',
  'INACTIVE',
  'DEPRECATED',
  'DRAFT',
  'PAUSED',
  'FAILED',
])

export type DetectorModelVersionStatusSchema = v.InferOutput<
  typeof DetectorModelVersionStatusSchema
>

export const AttributeJsonPathSchema = v.pipe(
  v.string(),
  v.regex(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type AttributeJsonPathSchema = v.InferOutput<typeof AttributeJsonPathSchema>

export const EvaluationMethodSchema = v.picklist(['BATCH', 'SERIAL'])

export type EvaluationMethodSchema = v.InferOutput<typeof EvaluationMethodSchema>

export const DetectorModelConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      detectorModelName: v.intersect([
        DetectorModelNameSchema,
        v.pipe(v.any(), v.description('The name of the detector model.')),
      ]),
      detectorModelVersion: v.intersect([
        DetectorModelVersionSchema,
        v.pipe(v.any(), v.description('The version of the detector model.')),
      ]),
      detectorModelDescription: v.intersect([
        DetectorModelDescriptionSchema,
        v.pipe(v.any(), v.description('A brief description of the detector model.')),
      ]),
      detectorModelArn: v.intersect([
        DetectorModelArnSchema,
        v.pipe(v.any(), v.description('The ARN of the detector model.')),
      ]),
      roleArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
          ),
        ),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the detector model was created.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the detector model was last updated.')),
      ]),
      status: v.intersect([
        DetectorModelVersionStatusSchema,
        v.pipe(v.any(), v.description('The status of the detector model.')),
      ]),
      key: v.intersect([
        AttributeJsonPathSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value used to identify a detector instance. When a device or system sends input, a new detector instance with a unique key value is created. AWS IoT Events can continue to route input to its corresponding detector instance based on this identifying information. </p> <p>This parameter uses a JSON-path expression to select the attribute-value pair in the message payload that is used for identification. To route the message to the correct detector instance, the device must send a message payload that contains the same attribute-value.</p>',
          ),
        ),
      ]),
      evaluationMethod: v.intersect([
        EvaluationMethodSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the order in which events are evaluated and how actions are executed. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about how the detector model is configured.'),
)

export type DetectorModelConfigurationSchema = v.InferOutput<
  typeof DetectorModelConfigurationSchema
>

export const CreateDetectorModelResponseSchema = v.partial(
  v.object({
    detectorModelConfiguration: v.intersect([
      DetectorModelConfigurationSchema,
      v.pipe(v.any(), v.description('Information about how the detector model is configured.')),
    ]),
  }),
)

export type CreateDetectorModelResponseSchema = v.InferOutput<
  typeof CreateDetectorModelResponseSchema
>

export const StateNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type StateNameSchema = v.InferOutput<typeof StateNameSchema>

export const EventNameSchema = v.pipe(v.string(), v.maxCodePoints(128))

export type EventNameSchema = v.InferOutput<typeof EventNameSchema>

export const ConditionSchema = v.pipe(v.string(), v.maxCodePoints(512))

export type ConditionSchema = v.InferOutput<typeof ConditionSchema>

export const VariableNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type VariableNameSchema = v.InferOutput<typeof VariableNameSchema>

export const VariableValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type VariableValueSchema = v.InferOutput<typeof VariableValueSchema>

export const SetVariableActionSchema = v.pipe(
  v.object({
    variableName: v.intersect([
      VariableNameSchema,
      v.pipe(v.any(), v.description('The name of the variable.')),
    ]),
    value: v.intersect([
      VariableValueSchema,
      v.pipe(v.any(), v.description('The new value of the variable.')),
    ]),
  }),
  v.description('Information about the variable and its new value.'),
)

export type SetVariableActionSchema = v.InferOutput<typeof SetVariableActionSchema>

export const TimerNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TimerNameSchema = v.InferOutput<typeof TimerNameSchema>

export const SecondsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(31622400))

export type SecondsSchema = v.InferOutput<typeof SecondsSchema>

export const SetTimerActionSchema = v.pipe(
  v.object({
    timerName: v.intersect([
      TimerNameSchema,
      v.pipe(v.any(), v.description('The name of the timer.')),
    ]),
    seconds: v.optional(
      v.intersect([
        SecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of seconds until the timer expires. The minimum value is 60 seconds to ensure accuracy. The maximum value is 31622400 seconds. seconds is deprecated. You can use durationExpression for SetTimerAction. The value of seconds can be used as a string expression for durationExpression.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    durationExpression: v.optional(
      v.intersect([
        VariableValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The duration of the timer, in seconds. You can use a string expression that includes numbers, variables (<code>$variable.&lt;variable-name&gt;</code>), and input values (<code>$input.&lt;input-name&gt;.&lt;path-to-datum&gt;</code>) as the duration. The range of the duration is 1-31622400 seconds. To ensure accuracy, the minimum duration is 60 seconds. The evaluated result of the duration is rounded down to the nearest whole number. ',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information needed to set the timer.'),
)

export type SetTimerActionSchema = v.InferOutput<typeof SetTimerActionSchema>

export const ClearTimerActionSchema = v.pipe(
  v.object({
    timerName: v.intersect([
      TimerNameSchema,
      v.pipe(v.any(), v.description('The name of the timer to clear.')),
    ]),
  }),
  v.description('Information needed to clear the timer.'),
)

export type ClearTimerActionSchema = v.InferOutput<typeof ClearTimerActionSchema>

export const ResetTimerActionSchema = v.pipe(
  v.object({
    timerName: v.intersect([
      TimerNameSchema,
      v.pipe(v.any(), v.description('The name of the timer to reset.')),
    ]),
  }),
  v.description(
    "Information required to reset the timer. The timer is reset to the previously evaluated result of the duration. The duration expression isn't reevaluated when you reset the timer.",
  ),
)

export type ResetTimerActionSchema = v.InferOutput<typeof ResetTimerActionSchema>

export const ActionSchema = v.pipe(
  v.partial(
    v.object({
      setVariable: v.intersect([
        SetVariableActionSchema,
        v.pipe(v.any(), v.description('Sets a variable to a specified value.')),
      ]),
      sns: v.intersect([
        SNSTopicPublishActionSchema,
        v.pipe(v.any(), v.description('Sends an Amazon SNS message.')),
      ]),
      iotTopicPublish: v.intersect([
        IotTopicPublishActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Publishes an MQTT message with the given topic to the AWS IoT message broker.',
          ),
        ),
      ]),
      setTimer: v.intersect([
        SetTimerActionSchema,
        v.pipe(v.any(), v.description('Information needed to set the timer.')),
      ]),
      clearTimer: v.intersect([
        ClearTimerActionSchema,
        v.pipe(v.any(), v.description('Information needed to clear the timer.')),
      ]),
      resetTimer: v.intersect([
        ResetTimerActionSchema,
        v.pipe(v.any(), v.description('Information needed to reset the timer.')),
      ]),
      lambda: v.intersect([
        LambdaActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Calls a Lambda function, passing in information about the detector model instance and the event that triggered the action.',
          ),
        ),
      ]),
      iotEvents: v.intersect([
        IotEventsActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sends AWS IoT Events input, which passes information about the detector model instance and the event that triggered the action.',
          ),
        ),
      ]),
      sqs: v.intersect([
        SqsActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sends information about the detector model instance and the event that triggered the action to an Amazon SQS queue.',
          ),
        ),
      ]),
      firehose: v.intersect([
        FirehoseActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sends information about the detector model instance and the event that triggered the action to an Amazon Kinesis Data Firehose delivery stream.',
          ),
        ),
      ]),
      dynamoDB: v.intersect([
        DynamoDBActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Writes to the DynamoDB table that you created. The default action payload contains all attribute-value pairs that have the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. One column of the DynamoDB table receives all attribute-value pairs in the payload that you specify. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-event-actions.html">Actions</a> in <i>AWS IoT Events Developer Guide</i>.',
          ),
        ),
      ]),
      dynamoDBv2: v.intersect([
        DynamoDBv2ActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Writes to the DynamoDB table that you created. The default action payload contains all attribute-value pairs that have the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. A separate column of the DynamoDB table receives one attribute-value pair in the payload that you specify. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-event-actions.html">Actions</a> in <i>AWS IoT Events Developer Guide</i>.',
          ),
        ),
      ]),
      iotSiteWise: v.intersect([
        IotSiteWiseActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sends information about the detector model instance and the event that triggered the action to an asset property in AWS IoT SiteWise .',
          ),
        ),
      ]),
    }),
  ),
  v.description('An action to be performed when the <code>condition</code> is TRUE.'),
)

export type ActionSchema = v.InferOutput<typeof ActionSchema>

export const ActionsSchema = v.array(ActionSchema)

export type ActionsSchema = v.InferOutput<typeof ActionsSchema>

export const EventSchema = v.pipe(
  v.object({
    eventName: v.intersect([
      EventNameSchema,
      v.pipe(v.any(), v.description('The name of the event.')),
    ]),
    condition: v.optional(
      v.intersect([
        ConditionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. The Boolean expression that, when TRUE, causes the <code>actions</code> to be performed. If not present, the actions are performed (=TRUE). If the expression result is not a Boolean value, the actions are not performed (=FALSE).',
          ),
        ),
      ]),
    ),
    actions: v.optional(
      v.intersect([ActionsSchema, v.pipe(v.any(), v.description('The actions to be performed.'))]),
    ),
  }),
  v.description(
    'Specifies the <code>actions</code> to be performed when the <code>condition</code> evaluates to TRUE.',
  ),
)

export type EventSchema = v.InferOutput<typeof EventSchema>

export const EventsSchema = v.array(EventSchema)

export type EventsSchema = v.InferOutput<typeof EventsSchema>

export const TransitionEventSchema = v.pipe(
  v.object({
    eventName: v.intersect([
      EventNameSchema,
      v.pipe(v.any(), v.description('The name of the transition event.')),
    ]),
    condition: v.intersect([
      ConditionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. A Boolean expression that when TRUE causes the actions to be performed and the <code>nextState</code> to be entered.',
        ),
      ),
    ]),
    actions: v.optional(
      v.intersect([ActionsSchema, v.pipe(v.any(), v.description('The actions to be performed.'))]),
    ),
    nextState: v.intersect([
      StateNameSchema,
      v.pipe(v.any(), v.description('The next state to enter.')),
    ]),
  }),
  v.description(
    'Specifies the actions performed and the next state entered when a <code>condition</code> evaluates to TRUE.',
  ),
)

export type TransitionEventSchema = v.InferOutput<typeof TransitionEventSchema>

export const TransitionEventsSchema = v.array(TransitionEventSchema)

export type TransitionEventsSchema = v.InferOutput<typeof TransitionEventsSchema>

export const OnInputLifecycleSchema = v.pipe(
  v.partial(
    v.object({
      events: v.intersect([
        EventsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the actions performed when the <code>condition</code> evaluates to TRUE.',
          ),
        ),
      ]),
      transitionEvents: v.intersect([
        TransitionEventsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the actions performed, and the next state entered, when a <code>condition</code> evaluates to TRUE.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the actions performed when the <code>condition</code> evaluates to TRUE.',
  ),
)

export type OnInputLifecycleSchema = v.InferOutput<typeof OnInputLifecycleSchema>

export const OnEnterLifecycleSchema = v.pipe(
  v.partial(
    v.object({
      events: v.intersect([
        EventsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the actions that are performed when the state is entered and the <code>condition</code> is <code>TRUE</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'When entering this state, perform these <code>actions</code> if the <code>condition</code> is TRUE.',
  ),
)

export type OnEnterLifecycleSchema = v.InferOutput<typeof OnEnterLifecycleSchema>

export const OnExitLifecycleSchema = v.pipe(
  v.partial(
    v.object({
      events: v.intersect([
        EventsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code>actions</code> that are performed when the state is exited and the <code>condition</code> is <code>TRUE</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'When exiting this state, perform these <code>actions</code> if the specified <code>condition</code> is <code>TRUE</code>.',
  ),
)

export type OnExitLifecycleSchema = v.InferOutput<typeof OnExitLifecycleSchema>

export const StateSchema = v.pipe(
  v.object({
    stateName: v.intersect([
      StateNameSchema,
      v.pipe(v.any(), v.description('The name of the state.')),
    ]),
    onInput: v.optional(
      v.intersect([
        OnInputLifecycleSchema,
        v.pipe(
          v.any(),
          v.description(
            'When an input is received and the <code>condition</code> is TRUE, perform the specified <code>actions</code>.',
          ),
        ),
      ]),
    ),
    onEnter: v.optional(
      v.intersect([
        OnEnterLifecycleSchema,
        v.pipe(
          v.any(),
          v.description(
            'When entering this state, perform these <code>actions</code> if the <code>condition</code> is TRUE.',
          ),
        ),
      ]),
    ),
    onExit: v.optional(
      v.intersect([
        OnExitLifecycleSchema,
        v.pipe(
          v.any(),
          v.description(
            'When exiting this state, perform these <code>actions</code> if the specified <code>condition</code> is <code>TRUE</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information that defines a state of a detector.'),
)

export type StateSchema = v.InferOutput<typeof StateSchema>

export const StatesSchema = v.pipe(v.array(StateSchema), v.minLength(1))

export type StatesSchema = v.InferOutput<typeof StatesSchema>

export const InputDescriptionSchema = v.pipe(v.string(), v.maxCodePoints(128))

export type InputDescriptionSchema = v.InferOutput<typeof InputDescriptionSchema>

export const InputArnSchema = v.string()

export type InputArnSchema = v.InferOutput<typeof InputArnSchema>

export const InputStatusSchema = v.picklist(['CREATING', 'UPDATING', 'ACTIVE', 'DELETING'])

export type InputStatusSchema = v.InferOutput<typeof InputStatusSchema>

export const InputConfigurationSchema = v.pipe(
  v.object({
    inputName: v.intersect([
      InputNameSchema,
      v.pipe(v.any(), v.description('The name of the input.')),
    ]),
    inputDescription: v.optional(
      v.intersect([
        InputDescriptionSchema,
        v.pipe(v.any(), v.description('A brief description of the input.')),
      ]),
    ),
    inputArn: v.intersect([
      InputArnSchema,
      v.pipe(v.any(), v.description('The ARN of the input.')),
    ]),
    creationTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time the input was created.')),
    ]),
    lastUpdateTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The last time the input was updated.')),
    ]),
    status: v.intersect([
      InputStatusSchema,
      v.pipe(v.any(), v.description('The status of the input.')),
    ]),
  }),
  v.description('Information about the configuration of an input.'),
)

export type InputConfigurationSchema = v.InferOutput<typeof InputConfigurationSchema>

export const CreateInputResponseSchema = v.partial(
  v.object({
    inputConfiguration: v.intersect([
      InputConfigurationSchema,
      v.pipe(v.any(), v.description('Information about the configuration of the input.')),
    ]),
  }),
)

export type CreateInputResponseSchema = v.InferOutput<typeof CreateInputResponseSchema>

export const AttributeSchema = v.pipe(
  v.object({
    jsonPath: v.intersect([
      AttributeJsonPathSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An expression that specifies an attribute-value pair in a JSON structure. Use this to specify an attribute from the JSON payload that is made available by the input. Inputs are derived from messages sent to AWS IoT Events (<code>BatchPutMessage</code>). Each such message contains a JSON payload. The attribute (and its paired value) specified here are available for use in the <code>condition</code> expressions used by detectors. </p> <p>Syntax: <code>&lt;field-name&gt;.&lt;field-name&gt;...</code> </p>',
        ),
      ),
    ]),
  }),
  v.description(
    'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload. Those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors. ',
  ),
)

export type AttributeSchema = v.InferOutput<typeof AttributeSchema>

export const AttributesSchema = v.pipe(v.array(AttributeSchema), v.minLength(1), v.maxLength(200))

export type AttributesSchema = v.InferOutput<typeof AttributesSchema>

export const DeleteAlarmModelResponseSchema = v.partial(v.object({}))

export type DeleteAlarmModelResponseSchema = v.InferOutput<typeof DeleteAlarmModelResponseSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const DeleteDetectorModelResponseSchema = v.partial(v.object({}))

export type DeleteDetectorModelResponseSchema = v.InferOutput<
  typeof DeleteDetectorModelResponseSchema
>

export const DeleteInputResponseSchema = v.partial(v.object({}))

export type DeleteInputResponseSchema = v.InferOutput<typeof DeleteInputResponseSchema>

export const StatusMessageSchema = v.string()

export type StatusMessageSchema = v.InferOutput<typeof StatusMessageSchema>

export const AlarmModelNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type AlarmModelNameSchema = v.InferOutput<typeof AlarmModelNameSchema>

export const AlarmModelDescriptionSchema = v.pipe(v.string(), v.maxCodePoints(128))

export type AlarmModelDescriptionSchema = v.InferOutput<typeof AlarmModelDescriptionSchema>

export const SeveritySchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))

export type SeveritySchema = v.InferOutput<typeof SeveritySchema>

export const AlarmRuleSchema = v.pipe(
  v.partial(
    v.object({
      simpleRule: v.intersect([
        SimpleRuleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A rule that compares an input property value to a threshold value with a comparison operator.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Defines when your alarm is invoked.'),
)

export type AlarmRuleSchema = v.InferOutput<typeof AlarmRuleSchema>

export const AlarmNotificationSchema = v.pipe(
  v.partial(
    v.object({
      notificationActions: v.intersect([
        NotificationActionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about one or more notification actions.'),
)

export type AlarmNotificationSchema = v.InferOutput<typeof AlarmNotificationSchema>

export const AlarmEventActionsSchema = v.pipe(
  v.partial(
    v.object({
      alarmActions: v.intersect([
        AlarmActionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies one or more supported actions to receive notifications when the alarm state changes.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about one or more alarm actions.'),
)

export type AlarmEventActionsSchema = v.InferOutput<typeof AlarmEventActionsSchema>

export const AlarmCapabilitiesSchema = v.pipe(
  v.partial(
    v.object({
      initializationConfiguration: v.intersect([
        InitializationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
          ),
        ),
      ]),
      acknowledgeFlow: v.intersect([
        AcknowledgeFlowSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether to get notified for alarm state changes.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the configuration information of alarm state changes.'),
)

export type AlarmCapabilitiesSchema = v.InferOutput<typeof AlarmCapabilitiesSchema>

export const DescribeAlarmModelResponseSchema = v.partial(
  v.object({
    creationTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The time the alarm model was created, in the Unix epoch format.'),
      ),
    ]),
    alarmModelArn: v.intersect([
      AlarmModelArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    alarmModelVersion: v.intersect([
      AlarmModelVersionSchema,
      v.pipe(v.any(), v.description('The version of the alarm model.')),
    ]),
    lastUpdateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The time the alarm model was last updated, in the Unix epoch format.'),
      ),
    ]),
    status: v.intersect([
      AlarmModelVersionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
        ),
      ),
    ]),
    statusMessage: v.intersect([
      StatusMessageSchema,
      v.pipe(v.any(), v.description(' Contains information about the status of the alarm model. ')),
    ]),
    alarmModelName: v.intersect([
      AlarmModelNameSchema,
      v.pipe(v.any(), v.description('The name of the alarm model.')),
    ]),
    alarmModelDescription: v.intersect([
      AlarmModelDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the alarm model.')),
    ]),
    roleArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    key: v.intersect([
      AttributeJsonPathSchema,
      v.pipe(
        v.any(),
        v.description(
          'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
        ),
      ),
    ]),
    severity: v.intersect([
      SeveritySchema,
      v.pipe(
        v.any(),
        v.description('A non-negative integer that reflects the severity level of the alarm.'),
      ),
    ]),
    alarmRule: v.intersect([
      AlarmRuleSchema,
      v.pipe(v.any(), v.description('Defines when your alarm is invoked.')),
    ]),
    alarmNotification: v.intersect([
      AlarmNotificationSchema,
      v.pipe(
        v.any(),
        v.description('Contains information about one or more notification actions.'),
      ),
    ]),
    alarmEventActions: v.intersect([
      AlarmEventActionsSchema,
      v.pipe(v.any(), v.description('Contains information about one or more alarm actions.')),
    ]),
    alarmCapabilities: v.intersect([
      AlarmCapabilitiesSchema,
      v.pipe(
        v.any(),
        v.description('Contains the configuration information of alarm state changes.'),
      ),
    ]),
  }),
)

export type DescribeAlarmModelResponseSchema = v.InferOutput<
  typeof DescribeAlarmModelResponseSchema
>

export const DetectorModelDefinitionSchema = v.pipe(
  v.object({
    states: v.intersect([
      StatesSchema,
      v.pipe(v.any(), v.description('Information about the states of the detector.')),
    ]),
    initialStateName: v.intersect([
      StateNameSchema,
      v.pipe(
        v.any(),
        v.description('The state that is entered at the creation of each detector (instance).'),
      ),
    ]),
  }),
  v.description('Information that defines how a detector operates.'),
)

export type DetectorModelDefinitionSchema = v.InferOutput<typeof DetectorModelDefinitionSchema>

export const DetectorModelSchema = v.pipe(
  v.partial(
    v.object({
      detectorModelDefinition: v.intersect([
        DetectorModelDefinitionSchema,
        v.pipe(v.any(), v.description('Information that defines how a detector operates.')),
      ]),
      detectorModelConfiguration: v.intersect([
        DetectorModelConfigurationSchema,
        v.pipe(v.any(), v.description('Information about how the detector is configured.')),
      ]),
    }),
  ),
  v.description('Information about the detector model.'),
)

export type DetectorModelSchema = v.InferOutput<typeof DetectorModelSchema>

export const DescribeDetectorModelResponseSchema = v.partial(
  v.object({
    detectorModel: v.intersect([
      DetectorModelSchema,
      v.pipe(v.any(), v.description('Information about the detector model.')),
    ]),
  }),
)

export type DescribeDetectorModelResponseSchema = v.InferOutput<
  typeof DescribeDetectorModelResponseSchema
>

export const AnalysisStatusSchema = v.picklist(['RUNNING', 'COMPLETE', 'FAILED'])

export type AnalysisStatusSchema = v.InferOutput<typeof AnalysisStatusSchema>

export const DescribeDetectorModelAnalysisResponseSchema = v.partial(
  v.object({
    status: v.intersect([
      AnalysisStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The status of the analysis activity. The status can be one of the following values:</p> <ul> <li> <p> <code>RUNNING</code> - AWS IoT Events is analyzing your detector model. This process can take several minutes to complete.</p> </li> <li> <p> <code>COMPLETE</code> - AWS IoT Events finished analyzing your detector model.</p> </li> <li> <p> <code>FAILED</code> - AWS IoT Events couldn't analyze your detector model. Try again later.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
)

export type DescribeDetectorModelAnalysisResponseSchema = v.InferOutput<
  typeof DescribeDetectorModelAnalysisResponseSchema
>

export const InputDefinitionSchema = v.pipe(
  v.object({
    attributes: v.intersect([
      AttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
        ),
      ),
    ]),
  }),
  v.description('The definition of the input.'),
)

export type InputDefinitionSchema = v.InferOutput<typeof InputDefinitionSchema>

export const InputSchema = v.pipe(
  v.partial(
    v.object({
      inputConfiguration: v.intersect([
        InputConfigurationSchema,
        v.pipe(v.any(), v.description('Information about the configuration of an input.')),
      ]),
      inputDefinition: v.intersect([
        InputDefinitionSchema,
        v.pipe(v.any(), v.description('The definition of the input.')),
      ]),
    }),
  ),
  v.description('Information about the input.'),
)

export type InputSchema = v.InferOutput<typeof InputSchema>

export const DescribeInputResponseSchema = v.partial(
  v.object({
    input: v.intersect([
      InputSchema,
      v.pipe(v.any(), v.description('Information about the input.')),
    ]),
  }),
)

export type DescribeInputResponseSchema = v.InferOutput<typeof DescribeInputResponseSchema>

export const LoggingLevelSchema = v.picklist(['ERROR', 'INFO', 'DEBUG'])

export type LoggingLevelSchema = v.InferOutput<typeof LoggingLevelSchema>

export const LoggingEnabledSchema = v.boolean()

export type LoggingEnabledSchema = v.InferOutput<typeof LoggingEnabledSchema>

export const KeyValueSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\-_:]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type KeyValueSchema = v.InferOutput<typeof KeyValueSchema>

export const DetectorDebugOptionSchema = v.pipe(
  v.object({
    detectorModelName: v.intersect([
      DetectorModelNameSchema,
      v.pipe(v.any(), v.description('The name of the detector model.')),
    ]),
    keyValue: v.optional(
      v.intersect([
        KeyValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the input attribute key used to create the detector (the instance of the detector model).',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The detector model and the specific detectors (instances) for which the logging level is given.',
  ),
)

export type DetectorDebugOptionSchema = v.InferOutput<typeof DetectorDebugOptionSchema>

export const DetectorDebugOptionsSchema = v.pipe(v.array(DetectorDebugOptionSchema), v.minLength(1))

export type DetectorDebugOptionsSchema = v.InferOutput<typeof DetectorDebugOptionsSchema>

export const LoggingOptionsSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role that grants permission to AWS IoT Events to perform logging.',
        ),
      ),
    ]),
    level: v.intersect([LoggingLevelSchema, v.pipe(v.any(), v.description('The logging level.'))]),
    enabled: v.intersect([
      LoggingEnabledSchema,
      v.pipe(v.any(), v.description('If TRUE, logging is enabled for AWS IoT Events.')),
    ]),
    detectorDebugOptions: v.optional(
      v.intersect([
        DetectorDebugOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information that identifies those detector models and their detectors (instances) for which the logging level is given.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The values of the AWS IoT Events logging options.'),
)

export type LoggingOptionsSchema = v.InferOutput<typeof LoggingOptionsSchema>

export const DescribeLoggingOptionsResponseSchema = v.partial(
  v.object({
    loggingOptions: v.intersect([
      LoggingOptionsSchema,
      v.pipe(v.any(), v.description('The current settings of the AWS IoT Events logging options.')),
    ]),
  }),
)

export type DescribeLoggingOptionsResponseSchema = v.InferOutput<
  typeof DescribeLoggingOptionsResponseSchema
>

export const UnsupportedOperationExceptionSchema = v.any()

export type UnsupportedOperationExceptionSchema = v.InferOutput<
  typeof UnsupportedOperationExceptionSchema
>

export const AnalysisTypeSchema = v.string()

export type AnalysisTypeSchema = v.InferOutput<typeof AnalysisTypeSchema>

export const AnalysisResultLevelSchema = v.picklist(['INFO', 'WARNING', 'ERROR'])

export type AnalysisResultLevelSchema = v.InferOutput<typeof AnalysisResultLevelSchema>

export const AnalysisMessageSchema = v.string()

export type AnalysisMessageSchema = v.InferOutput<typeof AnalysisMessageSchema>

export const AnalysisResultLocationPathSchema = v.string()

export type AnalysisResultLocationPathSchema = v.InferOutput<
  typeof AnalysisResultLocationPathSchema
>

export const AnalysisResultLocationSchema = v.pipe(
  v.partial(
    v.object({
      path: v.intersect([
        AnalysisResultLocationPathSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <a href="https://github.com/json-path/JsonPath">JsonPath</a> expression that identifies the error field in your detector model.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information that you can use to locate the field in your detector model that the analysis result references.',
  ),
)

export type AnalysisResultLocationSchema = v.InferOutput<typeof AnalysisResultLocationSchema>

export const AnalysisResultLocationsSchema = v.array(AnalysisResultLocationSchema)

export type AnalysisResultLocationsSchema = v.InferOutput<typeof AnalysisResultLocationsSchema>

export const AnalysisResultSchema = v.pipe(
  v.partial(
    v.object({
      type: v.intersect([
        AnalysisTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of the analysis result. Analyses fall into the following types based on the validators used to generate the analysis result:</p> <ul> <li> <p> <code>supported-actions</code> - You must specify AWS IoT Events supported actions that work with other AWS services in a supported AWS Region.</p> </li> <li> <p> <code>service-limits</code> - Resources or API operations can\'t exceed service quotas (also known as limits). Update your detector model or request a quota increase.</p> </li> <li> <p> <code>structure</code> - The detector model must follow a structure that AWS IoT Events supports. </p> </li> <li> <p> <code>expression-syntax</code> - Your expression must follow the required syntax.</p> </li> <li> <p> <code>data-type</code> - Data types referenced in the detector model must be compatible.</p> </li> <li> <p> <code>referenced-data</code> - You must define the data referenced in your detector model before you can use the data.</p> </li> <li> <p> <code>referenced-resource</code> - Resources that the detector model uses must be available.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-analyze-api.html">Running detector model analyses</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
          ),
        ),
      ]),
      level: v.intersect([
        AnalysisResultLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The severity level of the analysis result. Based on the severity level, analysis results fall into three general categories:</p> <ul> <li> <p> <code>INFO</code> - An information result tells you about a significant field in your detector model. This type of result usually doesn't require immediate action.</p> </li> <li> <p> <code>WARNING</code> - A warning result draws special attention to fields that might cause issues for your detector model. We recommend that you review warnings and take necessary actions before you use your detector model in production environments. Otherwise, the detector model might not work as expected.</p> </li> <li> <p> <code>ERROR</code> - An error result notifies you about a problem found in your detector model. You must fix all errors before you can publish your detector model.</p> </li> </ul>",
          ),
        ),
      ]),
      message: v.intersect([
        AnalysisMessageSchema,
        v.pipe(
          v.any(),
          v.description('Contains additional information about the analysis result.'),
        ),
      ]),
      locations: v.intersect([
        AnalysisResultLocationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains one or more locations that you can use to locate the fields in your detector model that the analysis result references.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the result of the analysis.'),
)

export type AnalysisResultSchema = v.InferOutput<typeof AnalysisResultSchema>

export const AnalysisResultsSchema = v.array(AnalysisResultSchema)

export type AnalysisResultsSchema = v.InferOutput<typeof AnalysisResultsSchema>

export const NextTokenSchema = v.string()

export type NextTokenSchema = v.InferOutput<typeof NextTokenSchema>

export const GetDetectorModelAnalysisResultsResponseSchema = v.partial(
  v.object({
    analysisResults: v.intersect([
      AnalysisResultsSchema,
      v.pipe(v.any(), v.description('Contains information about one or more analysis results.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type GetDetectorModelAnalysisResultsResponseSchema = v.InferOutput<
  typeof GetDetectorModelAnalysisResultsResponseSchema
>

export const AlarmModelVersionSummarySchema = v.pipe(
  v.partial(
    v.object({
      alarmModelName: v.intersect([
        AlarmModelNameSchema,
        v.pipe(v.any(), v.description('The name of the alarm model.')),
      ]),
      alarmModelArn: v.intersect([
        AlarmModelArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          ),
        ),
      ]),
      alarmModelVersion: v.intersect([
        AlarmModelVersionSchema,
        v.pipe(v.any(), v.description('The version of the alarm model.')),
      ]),
      roleArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          ),
        ),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time the alarm model was created, in the Unix epoch format.'),
        ),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time the alarm model was last updated, in the Unix epoch format.'),
        ),
      ]),
      status: v.intersect([
        AlarmModelVersionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
          ),
        ),
      ]),
      statusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(' Contains information about the status of the alarm model version. '),
        ),
      ]),
    }),
  ),
  v.description('Contains a summary of an alarm model version.'),
)

export type AlarmModelVersionSummarySchema = v.InferOutput<typeof AlarmModelVersionSummarySchema>

export const AlarmModelVersionSummariesSchema = v.array(AlarmModelVersionSummarySchema)

export type AlarmModelVersionSummariesSchema = v.InferOutput<
  typeof AlarmModelVersionSummariesSchema
>

export const ListAlarmModelVersionsResponseSchema = v.partial(
  v.object({
    alarmModelVersionSummaries: v.intersect([
      AlarmModelVersionSummariesSchema,
      v.pipe(v.any(), v.description('A list that summarizes each alarm model version.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListAlarmModelVersionsResponseSchema = v.InferOutput<
  typeof ListAlarmModelVersionsResponseSchema
>

export const AlarmModelSummarySchema = v.pipe(
  v.partial(
    v.object({
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time the alarm model was created, in the Unix epoch format.'),
        ),
      ]),
      alarmModelDescription: v.intersect([
        AlarmModelDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the alarm model.')),
      ]),
      alarmModelName: v.intersect([
        AlarmModelNameSchema,
        v.pipe(v.any(), v.description('The name of the alarm model.')),
      ]),
    }),
  ),
  v.description('Contains a summary of an alarm model.'),
)

export type AlarmModelSummarySchema = v.InferOutput<typeof AlarmModelSummarySchema>

export const AlarmModelSummariesSchema = v.array(AlarmModelSummarySchema)

export type AlarmModelSummariesSchema = v.InferOutput<typeof AlarmModelSummariesSchema>

export const ListAlarmModelsResponseSchema = v.partial(
  v.object({
    alarmModelSummaries: v.intersect([
      AlarmModelSummariesSchema,
      v.pipe(v.any(), v.description('A list that summarizes each alarm model.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListAlarmModelsResponseSchema = v.InferOutput<typeof ListAlarmModelsResponseSchema>

export const DetectorModelVersionSummarySchema = v.pipe(
  v.partial(
    v.object({
      detectorModelName: v.intersect([
        DetectorModelNameSchema,
        v.pipe(v.any(), v.description('The name of the detector model.')),
      ]),
      detectorModelVersion: v.intersect([
        DetectorModelVersionSchema,
        v.pipe(v.any(), v.description('The ID of the detector model version.')),
      ]),
      detectorModelArn: v.intersect([
        DetectorModelArnSchema,
        v.pipe(v.any(), v.description('The ARN of the detector model version.')),
      ]),
      roleArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the role that grants the detector model permission to perform its tasks.',
          ),
        ),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the detector model version was created.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time the detector model version was updated.')),
      ]),
      status: v.intersect([
        DetectorModelVersionStatusSchema,
        v.pipe(v.any(), v.description('The status of the detector model version.')),
      ]),
      evaluationMethod: v.intersect([
        EvaluationMethodSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the order in which events are evaluated and how actions are executed. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the detector model version.'),
)

export type DetectorModelVersionSummarySchema = v.InferOutput<
  typeof DetectorModelVersionSummarySchema
>

export const DetectorModelVersionSummariesSchema = v.array(DetectorModelVersionSummarySchema)

export type DetectorModelVersionSummariesSchema = v.InferOutput<
  typeof DetectorModelVersionSummariesSchema
>

export const ListDetectorModelVersionsResponseSchema = v.partial(
  v.object({
    detectorModelVersionSummaries: v.intersect([
      DetectorModelVersionSummariesSchema,
      v.pipe(v.any(), v.description('Summary information about the detector model versions.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListDetectorModelVersionsResponseSchema = v.InferOutput<
  typeof ListDetectorModelVersionsResponseSchema
>

export const DetectorModelSummarySchema = v.pipe(
  v.partial(
    v.object({
      detectorModelName: v.intersect([
        DetectorModelNameSchema,
        v.pipe(v.any(), v.description('The name of the detector model.')),
      ]),
      detectorModelDescription: v.intersect([
        DetectorModelDescriptionSchema,
        v.pipe(v.any(), v.description('A brief description of the detector model.')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the detector model was created.')),
      ]),
    }),
  ),
  v.description('Information about the detector model.'),
)

export type DetectorModelSummarySchema = v.InferOutput<typeof DetectorModelSummarySchema>

export const DetectorModelSummariesSchema = v.array(DetectorModelSummarySchema)

export type DetectorModelSummariesSchema = v.InferOutput<typeof DetectorModelSummariesSchema>

export const ListDetectorModelsResponseSchema = v.partial(
  v.object({
    detectorModelSummaries: v.intersect([
      DetectorModelSummariesSchema,
      v.pipe(v.any(), v.description('Summary information about the detector models.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListDetectorModelsResponseSchema = v.InferOutput<
  typeof ListDetectorModelsResponseSchema
>

export const ResourceNameSchema = v.string()

export type ResourceNameSchema = v.InferOutput<typeof ResourceNameSchema>

export const RoutedResourceSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description(' The name of the routed resource. ')),
      ]),
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The ARN of the routed resource. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Contains information about the routed resource. '),
)

export type RoutedResourceSchema = v.InferOutput<typeof RoutedResourceSchema>

export const RoutedResourcesSchema = v.array(RoutedResourceSchema)

export type RoutedResourcesSchema = v.InferOutput<typeof RoutedResourcesSchema>

export const ListInputRoutingsResponseSchema = v.partial(
  v.object({
    routedResources: v.intersect([
      RoutedResourcesSchema,
      v.pipe(v.any(), v.description(' Summary information about the routed resources. ')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The token that you can use to return the next set of results, or <code>null</code> if there are no more results. ',
        ),
      ),
    ]),
  }),
)

export type ListInputRoutingsResponseSchema = v.InferOutput<typeof ListInputRoutingsResponseSchema>

export const IotEventsInputIdentifierSchema = v.pipe(
  v.object({
    inputName: v.intersect([
      InputNameSchema,
      v.pipe(v.any(), v.description(' The name of the input routed to AWS IoT Events. ')),
    ]),
  }),
  v.description(' The identifier of the input routed to AWS IoT Events. '),
)

export type IotEventsInputIdentifierSchema = v.InferOutput<typeof IotEventsInputIdentifierSchema>

export const AssetModelIdSchema = v.string()

export type AssetModelIdSchema = v.InferOutput<typeof AssetModelIdSchema>

export const IotSiteWiseAssetModelPropertyIdentifierSchema = v.pipe(
  v.object({
    assetModelId: v.intersect([
      AssetModelIdSchema,
      v.pipe(v.any(), v.description(' The ID of the AWS IoT SiteWise asset model. ')),
    ]),
    propertyId: v.intersect([
      AssetPropertyIdSchema,
      v.pipe(v.any(), v.description(' The ID of the AWS IoT SiteWise asset property. ')),
    ]),
  }),
  v.description(' The asset model property identifer of the input routed from AWS IoT SiteWise. '),
)

export type IotSiteWiseAssetModelPropertyIdentifierSchema = v.InferOutput<
  typeof IotSiteWiseAssetModelPropertyIdentifierSchema
>

export const IotSiteWiseInputIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      iotSiteWiseAssetModelPropertyIdentifier: v.intersect([
        IotSiteWiseAssetModelPropertyIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(' The identifier of the AWS IoT SiteWise asset model property. '),
        ),
      ]),
    }),
  ),
  v.description(' The identifer of the input routed from AWS IoT SiteWise. '),
)

export type IotSiteWiseInputIdentifierSchema = v.InferOutput<
  typeof IotSiteWiseInputIdentifierSchema
>

export const InputSummarySchema = v.pipe(
  v.partial(
    v.object({
      inputName: v.intersect([
        InputNameSchema,
        v.pipe(v.any(), v.description('The name of the input.')),
      ]),
      inputDescription: v.intersect([
        InputDescriptionSchema,
        v.pipe(v.any(), v.description('A brief description of the input.')),
      ]),
      inputArn: v.intersect([
        InputArnSchema,
        v.pipe(v.any(), v.description('The ARN of the input.')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the input was created.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time the input was updated.')),
      ]),
      status: v.intersect([
        InputStatusSchema,
        v.pipe(v.any(), v.description('The status of the input.')),
      ]),
    }),
  ),
  v.description('Information about the input.'),
)

export type InputSummarySchema = v.InferOutput<typeof InputSummarySchema>

export const InputSummariesSchema = v.array(InputSummarySchema)

export type InputSummariesSchema = v.InferOutput<typeof InputSummariesSchema>

export const ListInputsResponseSchema = v.partial(
  v.object({
    inputSummaries: v.intersect([
      InputSummariesSchema,
      v.pipe(v.any(), v.description('Summary information about the inputs.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListInputsResponseSchema = v.InferOutput<typeof ListInputsResponseSchema>

export const TagsSchema = v.array(TagSchema)

export type TagsSchema = v.InferOutput<typeof TagsSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('The list of tags assigned to the resource.')),
    ]),
  }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const AnalysisIdSchema = v.string()

export type AnalysisIdSchema = v.InferOutput<typeof AnalysisIdSchema>

export const StartDetectorModelAnalysisResponseSchema = v.partial(
  v.object({
    analysisId: v.intersect([
      AnalysisIdSchema,
      v.pipe(v.any(), v.description('The ID that you can use to retrieve the analysis result.')),
    ]),
  }),
)

export type StartDetectorModelAnalysisResponseSchema = v.InferOutput<
  typeof StartDetectorModelAnalysisResponseSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponseSchema = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponseSchema = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateAlarmModelResponseSchema = v.partial(
  v.object({
    creationTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The time the alarm model was created, in the Unix epoch format.'),
      ),
    ]),
    alarmModelArn: v.intersect([
      AlarmModelArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    alarmModelVersion: v.intersect([
      AlarmModelVersionSchema,
      v.pipe(v.any(), v.description('The version of the alarm model.')),
    ]),
    lastUpdateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The time the alarm model was last updated, in the Unix epoch format.'),
      ),
    ]),
    status: v.intersect([
      AlarmModelVersionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
)

export type UpdateAlarmModelResponseSchema = v.InferOutput<typeof UpdateAlarmModelResponseSchema>

export const UpdateDetectorModelResponseSchema = v.partial(
  v.object({
    detectorModelConfiguration: v.intersect([
      DetectorModelConfigurationSchema,
      v.pipe(v.any(), v.description('Information about how the detector model is configured.')),
    ]),
  }),
)

export type UpdateDetectorModelResponseSchema = v.InferOutput<
  typeof UpdateDetectorModelResponseSchema
>

export const UpdateInputResponseSchema = v.partial(
  v.object({
    inputConfiguration: v.intersect([
      InputConfigurationSchema,
      v.pipe(v.any(), v.description('Information about the configuration of the input.')),
    ]),
  }),
)

export type UpdateInputResponseSchema = v.InferOutput<typeof UpdateInputResponseSchema>

export const CreateAlarmModelRequestSchema = v.object({
  alarmModelName: v.intersect([
    AlarmModelNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "A unique name that helps you identify the alarm model. You can't change this name after you create the alarm model.",
      ),
    ),
  ]),
  alarmModelDescription: v.optional(
    v.intersect([
      AlarmModelDescriptionSchema,
      v.pipe(v.any(), v.description('A description that tells you what the alarm model detects.')),
    ]),
  ),
  roleArn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of key-value pairs that contain metadata for the alarm model. The tags help you manage the alarm model. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/tagging-iotevents.html">Tagging your AWS IoT Events resources</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You can create up to 50 tags for one alarm model.</p>',
        ),
      ),
    ]),
  ),
  key: v.optional(
    v.intersect([
      AttributeJsonPathSchema,
      v.pipe(
        v.any(),
        v.description(
          'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
        ),
      ),
    ]),
  ),
  severity: v.optional(
    v.intersect([
      SeveritySchema,
      v.pipe(
        v.any(),
        v.description('A non-negative integer that reflects the severity level of the alarm.'),
      ),
    ]),
  ),
  alarmRule: v.intersect([
    AlarmRuleSchema,
    v.pipe(v.any(), v.description('Defines when your alarm is invoked.')),
  ]),
  alarmNotification: v.optional(
    v.intersect([
      AlarmNotificationSchema,
      v.pipe(
        v.any(),
        v.description('Contains information about one or more notification actions.'),
      ),
    ]),
  ),
  alarmEventActions: v.optional(
    v.intersect([
      AlarmEventActionsSchema,
      v.pipe(v.any(), v.description('Contains information about one or more alarm actions.')),
    ]),
  ),
  alarmCapabilities: v.optional(
    v.intersect([
      AlarmCapabilitiesSchema,
      v.pipe(
        v.any(),
        v.description('Contains the configuration information of alarm state changes.'),
      ),
    ]),
  ),
})

export type CreateAlarmModelRequestSchema = v.InferOutput<typeof CreateAlarmModelRequestSchema>

export const CreateDetectorModelRequestSchema = v.object({
  detectorModelName: v.intersect([
    DetectorModelNameSchema,
    v.pipe(v.any(), v.description('The name of the detector model.')),
  ]),
  detectorModelDefinition: v.intersect([
    DetectorModelDefinitionSchema,
    v.pipe(v.any(), v.description('Information that defines how the detectors operate.')),
  ]),
  detectorModelDescription: v.optional(
    v.intersect([
      DetectorModelDescriptionSchema,
      v.pipe(v.any(), v.description('A brief description of the detector model.')),
    ]),
  ),
  key: v.optional(
    v.intersect([
      AttributeJsonPathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The input attribute key used to identify a device or system to create a detector (an instance of the detector model) and then to route each input received to the appropriate detector (instance). This parameter uses a JSON-path expression in the message payload of each input to specify the attribute-value pair that is used to identify the device associated with the input.',
        ),
      ),
    ]),
  ),
  roleArn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Metadata that can be used to manage the detector model.')),
    ]),
  ),
  evaluationMethod: v.optional(
    v.intersect([
      EvaluationMethodSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the order in which events are evaluated and how actions are executed. ',
        ),
      ),
    ]),
  ),
})

export type CreateDetectorModelRequestSchema = v.InferOutput<
  typeof CreateDetectorModelRequestSchema
>

export const CreateInputRequestSchema = v.object({
  inputName: v.intersect([
    InputNameSchema,
    v.pipe(v.any(), v.description('The name you want to give to the input.')),
  ]),
  inputDescription: v.optional(
    v.intersect([
      InputDescriptionSchema,
      v.pipe(v.any(), v.description('A brief description of the input.')),
    ]),
  ),
  inputDefinition: v.intersect([
    InputDefinitionSchema,
    v.pipe(v.any(), v.description('The definition of the input.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Metadata that can be used to manage the input.')),
    ]),
  ),
})

export type CreateInputRequestSchema = v.InferOutput<typeof CreateInputRequestSchema>

export const DeleteAlarmModelRequestSchema = v.partial(v.object({}))

export type DeleteAlarmModelRequestSchema = v.InferOutput<typeof DeleteAlarmModelRequestSchema>

export const DeleteDetectorModelRequestSchema = v.partial(v.object({}))

export type DeleteDetectorModelRequestSchema = v.InferOutput<
  typeof DeleteDetectorModelRequestSchema
>

export const DeleteInputRequestSchema = v.partial(v.object({}))

export type DeleteInputRequestSchema = v.InferOutput<typeof DeleteInputRequestSchema>

export const DescribeAlarmModelRequestSchema = v.partial(v.object({}))

export type DescribeAlarmModelRequestSchema = v.InferOutput<typeof DescribeAlarmModelRequestSchema>

export const DescribeDetectorModelAnalysisRequestSchema = v.partial(v.object({}))

export type DescribeDetectorModelAnalysisRequestSchema = v.InferOutput<
  typeof DescribeDetectorModelAnalysisRequestSchema
>

export const DescribeDetectorModelRequestSchema = v.partial(v.object({}))

export type DescribeDetectorModelRequestSchema = v.InferOutput<
  typeof DescribeDetectorModelRequestSchema
>

export const DescribeInputRequestSchema = v.partial(v.object({}))

export type DescribeInputRequestSchema = v.InferOutput<typeof DescribeInputRequestSchema>

export const DescribeLoggingOptionsRequestSchema = v.partial(v.object({}))

export type DescribeLoggingOptionsRequestSchema = v.InferOutput<
  typeof DescribeLoggingOptionsRequestSchema
>

export const MaxAnalysisResultsSchema = v.pipe(v.number(), v.integer())

export type MaxAnalysisResultsSchema = v.InferOutput<typeof MaxAnalysisResultsSchema>

export const GetDetectorModelAnalysisResultsRequestSchema = v.partial(v.object({}))

export type GetDetectorModelAnalysisResultsRequestSchema = v.InferOutput<
  typeof GetDetectorModelAnalysisResultsRequestSchema
>

export const InputIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      iotEventsInputIdentifier: v.intersect([
        IotEventsInputIdentifierSchema,
        v.pipe(v.any(), v.description(' The identifier of the input routed to AWS IoT Events. ')),
      ]),
      iotSiteWiseInputIdentifier: v.intersect([
        IotSiteWiseInputIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(' The identifer of the input routed from AWS IoT SiteWise. '),
        ),
      ]),
    }),
  ),
  v.description(' The identifer of the input. '),
)

export type InputIdentifierSchema = v.InferOutput<typeof InputIdentifierSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const ListAlarmModelVersionsRequestSchema = v.partial(v.object({}))

export type ListAlarmModelVersionsRequestSchema = v.InferOutput<
  typeof ListAlarmModelVersionsRequestSchema
>

export const ListAlarmModelsRequestSchema = v.partial(v.object({}))

export type ListAlarmModelsRequestSchema = v.InferOutput<typeof ListAlarmModelsRequestSchema>

export const ListDetectorModelVersionsRequestSchema = v.partial(v.object({}))

export type ListDetectorModelVersionsRequestSchema = v.InferOutput<
  typeof ListDetectorModelVersionsRequestSchema
>

export const ListDetectorModelsRequestSchema = v.partial(v.object({}))

export type ListDetectorModelsRequestSchema = v.InferOutput<typeof ListDetectorModelsRequestSchema>

export const ListInputRoutingsRequestSchema = v.object({
  inputIdentifier: v.intersect([
    InputIdentifierSchema,
    v.pipe(v.any(), v.description(' The identifer of the routed input. ')),
  ]),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description(' The maximum number of results to be returned per request. ')),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(' The token that you can use to return the next set of results. '),
      ),
    ]),
  ),
})

export type ListInputRoutingsRequestSchema = v.InferOutput<typeof ListInputRoutingsRequestSchema>

export const ListInputsRequestSchema = v.partial(v.object({}))

export type ListInputsRequestSchema = v.InferOutput<typeof ListInputsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const PutLoggingOptionsRequestSchema = v.object({
  loggingOptions: v.intersect([
    LoggingOptionsSchema,
    v.pipe(v.any(), v.description('The new values of the AWS IoT Events logging options.')),
  ]),
})

export type PutLoggingOptionsRequestSchema = v.InferOutput<typeof PutLoggingOptionsRequestSchema>

export const StartDetectorModelAnalysisRequestSchema = v.object({
  detectorModelDefinition: DetectorModelDefinitionSchema,
})

export type StartDetectorModelAnalysisRequestSchema = v.InferOutput<
  typeof StartDetectorModelAnalysisRequestSchema
>

export const TagKeysSchema = v.array(TagKeySchema)

export type TagKeysSchema = v.InferOutput<typeof TagKeysSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagsSchema,
    v.pipe(v.any(), v.description('The new or modified tags for the resource.')),
  ]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAlarmModelRequestSchema = v.object({
  alarmModelDescription: v.optional(
    v.intersect([
      AlarmModelDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the alarm model.')),
    ]),
  ),
  roleArn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  severity: v.optional(
    v.intersect([
      SeveritySchema,
      v.pipe(
        v.any(),
        v.description('A non-negative integer that reflects the severity level of the alarm.'),
      ),
    ]),
  ),
  alarmRule: v.intersect([
    AlarmRuleSchema,
    v.pipe(v.any(), v.description('Defines when your alarm is invoked.')),
  ]),
  alarmNotification: v.optional(
    v.intersect([
      AlarmNotificationSchema,
      v.pipe(
        v.any(),
        v.description('Contains information about one or more notification actions.'),
      ),
    ]),
  ),
  alarmEventActions: v.optional(
    v.intersect([
      AlarmEventActionsSchema,
      v.pipe(v.any(), v.description('Contains information about one or more alarm actions.')),
    ]),
  ),
  alarmCapabilities: v.optional(
    v.intersect([
      AlarmCapabilitiesSchema,
      v.pipe(
        v.any(),
        v.description('Contains the configuration information of alarm state changes.'),
      ),
    ]),
  ),
})

export type UpdateAlarmModelRequestSchema = v.InferOutput<typeof UpdateAlarmModelRequestSchema>

export const UpdateDetectorModelRequestSchema = v.object({
  detectorModelDefinition: v.intersect([
    DetectorModelDefinitionSchema,
    v.pipe(v.any(), v.description('Information that defines how a detector operates.')),
  ]),
  detectorModelDescription: v.optional(
    v.intersect([
      DetectorModelDescriptionSchema,
      v.pipe(v.any(), v.description('A brief description of the detector model.')),
    ]),
  ),
  roleArn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
      ),
    ),
  ]),
  evaluationMethod: v.optional(
    v.intersect([
      EvaluationMethodSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the order in which events are evaluated and how actions are executed. ',
        ),
      ),
    ]),
  ),
})

export type UpdateDetectorModelRequestSchema = v.InferOutput<
  typeof UpdateDetectorModelRequestSchema
>

export const UpdateInputRequestSchema = v.object({
  inputDescription: v.optional(
    v.intersect([
      InputDescriptionSchema,
      v.pipe(v.any(), v.description('A brief description of the input.')),
    ]),
  ),
  inputDefinition: v.intersect([
    InputDefinitionSchema,
    v.pipe(v.any(), v.description('The definition of the input.')),
  ]),
})

export type UpdateInputRequestSchema = v.InferOutput<typeof UpdateInputRequestSchema>

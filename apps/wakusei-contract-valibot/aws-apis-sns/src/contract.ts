import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ActionSchema,
  AttributeValueSchema,
  DelegateSchema,
  MessageAttributeValueSchema,
  PublishBatchRequestEntrySchema,
  StringSchema,
  TagKeySchema,
  TagSchema,
} from './components'

export const contract = {
  getActionAddPermission: oc
    .route({
      method: 'GET',
      path: '/#Action=AddPermission',
      description:
        "<p>Adds a statement to a topic's access control policy, granting access for the specified Amazon Web Services accounts to the specified actions.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        TopicArn: v.string(),
        Label: v.string(),
        AWSAccountId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(DelegateSchema),
        ),
        ActionName: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ActionSchema),
        ),
        Action: v.literal('AddPermission'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionAddPermission: oc
    .route({
      method: 'POST',
      path: '/#Action=AddPermission',
      description:
        "<p>Adds a statement to a topic's access control policy, granting access for the specified Amazon Web Services accounts to the specified actions.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('AddPermission'), Version: v.literal('2010-03-31') })),
  getActionCheckIfPhoneNumberIsOptedOut: oc
    .route({
      method: 'GET',
      path: '/#Action=CheckIfPhoneNumberIsOptedOut',
      description:
        '<p>Accepts a phone number and indicates whether the phone holder has opted out of receiving SMS messages from your Amazon Web Services account. You cannot send SMS messages to a number that is opted out.</p> <p>To resume sending messages, you can opt in the number by using the <code>OptInPhoneNumber</code> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        phoneNumber: v.string(),
        Action: v.literal('CheckIfPhoneNumberIsOptedOut'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionCheckIfPhoneNumberIsOptedOut: oc
    .route({
      method: 'POST',
      path: '/#Action=CheckIfPhoneNumberIsOptedOut',
      description:
        '<p>Accepts a phone number and indicates whether the phone holder has opted out of receiving SMS messages from your Amazon Web Services account. You cannot send SMS messages to a number that is opted out.</p> <p>To resume sending messages, you can opt in the number by using the <code>OptInPhoneNumber</code> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('CheckIfPhoneNumberIsOptedOut'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  getActionConfirmSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=ConfirmSubscription',
      description:
        'Verifies an endpoint owner\'s intent to receive messages by validating the token sent to the endpoint by an earlier <code>Subscribe</code> action. If the token is valid, the action creates a new subscription and returns its Amazon Resource Name (ARN). This call requires an AWS signature only when the <code>AuthenticateOnUnsubscribe</code> flag is set to "true".',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TopicArn: v.string(),
        Token: v.string(),
        AuthenticateOnUnsubscribe: v.optional(v.string()),
        Action: v.literal('ConfirmSubscription'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionConfirmSubscription: oc
    .route({
      method: 'POST',
      path: '/#Action=ConfirmSubscription',
      description:
        'Verifies an endpoint owner\'s intent to receive messages by validating the token sent to the endpoint by an earlier <code>Subscribe</code> action. If the token is valid, the action creates a new subscription and returns its Amazon Resource Name (ARN). This call requires an AWS signature only when the <code>AuthenticateOnUnsubscribe</code> flag is set to "true".',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('ConfirmSubscription'), Version: v.literal('2010-03-31') }),
    ),
  getActionCreatePlatformApplication: oc
    .route({
      method: 'GET',
      path: '/#Action=CreatePlatformApplication',
      description:
        '<p>Creates a platform application object for one of the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging), to which devices and mobile apps may register. You must specify <code>PlatformPrincipal</code> and <code>PlatformCredential</code> attributes when using the <code>CreatePlatformApplication</code> action.</p> <p> <code>PlatformPrincipal</code> and <code>PlatformCredential</code> are received from the notification service.</p> <ul> <li> <p>For <code>ADM</code>, <code>PlatformPrincipal</code> is <code>client id</code> and <code>PlatformCredential</code> is <code>client secret</code>.</p> </li> <li> <p>For <code>Baidu</code>, <code>PlatformPrincipal</code> is <code>API key</code> and <code>PlatformCredential</code> is <code>secret key</code>.</p> </li> <li> <p>For <code>APNS</code> and <code>APNS_SANDBOX</code> using certificate credentials, <code>PlatformPrincipal</code> is <code>SSL certificate</code> and <code>PlatformCredential</code> is <code>private key</code>.</p> </li> <li> <p>For <code>APNS</code> and <code>APNS_SANDBOX</code> using token credentials, <code>PlatformPrincipal</code> is <code>signing key ID</code> and <code>PlatformCredential</code> is <code>signing key</code>.</p> </li> <li> <p>For <code>GCM</code> (Firebase Cloud Messaging), there is no <code>PlatformPrincipal</code> and the <code>PlatformCredential</code> is <code>API key</code>.</p> </li> <li> <p>For <code>MPNS</code>, <code>PlatformPrincipal</code> is <code>TLS certificate</code> and <code>PlatformCredential</code> is <code>private key</code>.</p> </li> <li> <p>For <code>WNS</code>, <code>PlatformPrincipal</code> is <code>Package Security Identifier</code> and <code>PlatformCredential</code> is <code>secret key</code>.</p> </li> </ul> <p>You can use the returned <code>PlatformApplicationArn</code> as an attribute for the <code>CreatePlatformEndpoint</code> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.string(),
        Platform: v.string(),
        Attributes: v.record(v.string(), StringSchema),
        Action: v.literal('CreatePlatformApplication'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionCreatePlatformApplication: oc
    .route({
      method: 'POST',
      path: '/#Action=CreatePlatformApplication',
      description:
        '<p>Creates a platform application object for one of the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging), to which devices and mobile apps may register. You must specify <code>PlatformPrincipal</code> and <code>PlatformCredential</code> attributes when using the <code>CreatePlatformApplication</code> action.</p> <p> <code>PlatformPrincipal</code> and <code>PlatformCredential</code> are received from the notification service.</p> <ul> <li> <p>For <code>ADM</code>, <code>PlatformPrincipal</code> is <code>client id</code> and <code>PlatformCredential</code> is <code>client secret</code>.</p> </li> <li> <p>For <code>Baidu</code>, <code>PlatformPrincipal</code> is <code>API key</code> and <code>PlatformCredential</code> is <code>secret key</code>.</p> </li> <li> <p>For <code>APNS</code> and <code>APNS_SANDBOX</code> using certificate credentials, <code>PlatformPrincipal</code> is <code>SSL certificate</code> and <code>PlatformCredential</code> is <code>private key</code>.</p> </li> <li> <p>For <code>APNS</code> and <code>APNS_SANDBOX</code> using token credentials, <code>PlatformPrincipal</code> is <code>signing key ID</code> and <code>PlatformCredential</code> is <code>signing key</code>.</p> </li> <li> <p>For <code>GCM</code> (Firebase Cloud Messaging), there is no <code>PlatformPrincipal</code> and the <code>PlatformCredential</code> is <code>API key</code>.</p> </li> <li> <p>For <code>MPNS</code>, <code>PlatformPrincipal</code> is <code>TLS certificate</code> and <code>PlatformCredential</code> is <code>private key</code>.</p> </li> <li> <p>For <code>WNS</code>, <code>PlatformPrincipal</code> is <code>Package Security Identifier</code> and <code>PlatformCredential</code> is <code>secret key</code>.</p> </li> </ul> <p>You can use the returned <code>PlatformApplicationArn</code> as an attribute for the <code>CreatePlatformEndpoint</code> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('CreatePlatformApplication'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  getActionCreatePlatformEndpoint: oc
    .route({
      method: 'GET',
      path: '/#Action=CreatePlatformEndpoint',
      description:
        '<p>Creates an endpoint for a device and mobile app on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. <code>CreatePlatformEndpoint</code> requires the <code>PlatformApplicationArn</code> that is returned from <code>CreatePlatformApplication</code>. You can use the returned <code>EndpointArn</code> to send a message to a mobile app or by the <code>Subscribe</code> action for subscription to a topic. The <code>CreatePlatformEndpoint</code> action is idempotent, so if the requester already owns an endpoint with the same device token and attributes, that endpoint\'s ARN is returned without creating a new endpoint. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. </p> <p>When using <code>CreatePlatformEndpoint</code> with Baidu, two attributes must be provided: ChannelId and UserId. The token field must also contain the ChannelId. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePushBaiduEndpoint.html">Creating an Amazon SNS Endpoint for Baidu</a>. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PlatformApplicationArn: v.string(),
        Token: v.string(),
        CustomUserData: v.optional(v.string()),
        Attributes: v.optional(v.record(v.string(), StringSchema)),
        Action: v.literal('CreatePlatformEndpoint'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionCreatePlatformEndpoint: oc
    .route({
      method: 'POST',
      path: '/#Action=CreatePlatformEndpoint',
      description:
        '<p>Creates an endpoint for a device and mobile app on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. <code>CreatePlatformEndpoint</code> requires the <code>PlatformApplicationArn</code> that is returned from <code>CreatePlatformApplication</code>. You can use the returned <code>EndpointArn</code> to send a message to a mobile app or by the <code>Subscribe</code> action for subscription to a topic. The <code>CreatePlatformEndpoint</code> action is idempotent, so if the requester already owns an endpoint with the same device token and attributes, that endpoint\'s ARN is returned without creating a new endpoint. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. </p> <p>When using <code>CreatePlatformEndpoint</code> with Baidu, two attributes must be provided: ChannelId and UserId. The token field must also contain the ChannelId. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePushBaiduEndpoint.html">Creating an Amazon SNS Endpoint for Baidu</a>. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CreatePlatformEndpoint'), Version: v.literal('2010-03-31') }),
    ),
  getActionCreateSMSSandboxPhoneNumber: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateSMSSandboxPhoneNumber',
      description:
        '<p>Adds a destination phone number to an Amazon Web Services account in the SMS sandbox and sends a one-time password (OTP) to that phone number.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PhoneNumber: v.pipe(v.string(), v.regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/), v.maxCodePoints(20)),
        LanguageCode: v.optional(
          v.pipe(
            v.picklist([
              'en-US',
              'en-GB',
              'es-419',
              'es-ES',
              'de-DE',
              'fr-CA',
              'fr-FR',
              'it-IT',
              'ja-JP',
              'pt-BR',
              'kr-KR',
              'zh-CN',
              'zh-TW',
            ]),
            v.description('Supported language code for sending OTP message'),
          ),
        ),
        Action: v.literal('CreateSMSSandboxPhoneNumber'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionCreateSMSSandboxPhoneNumber: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateSMSSandboxPhoneNumber',
      description:
        '<p>Adds a destination phone number to an Amazon Web Services account in the SMS sandbox and sends a one-time password (OTP) to that phone number.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('CreateSMSSandboxPhoneNumber'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  getActionCreateTopic: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateTopic',
      description:
        'Creates a topic to which notifications can be published. Users can create at most 100,000 standard topics (at most 1,000 FIFO topics). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-create-topic.html">Creating an Amazon SNS topic</a> in the <i>Amazon SNS Developer Guide</i>. This action is idempotent, so if the requester already owns a topic with the specified name, that topic\'s ARN is returned without creating a new topic.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.string(),
        Attributes: v.optional(v.record(v.string(), AttributeValueSchema)),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
          ),
        ),
        DataProtectionPolicy: v.optional(v.string()),
        Action: v.literal('CreateTopic'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionCreateTopic: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateTopic',
      description:
        'Creates a topic to which notifications can be published. Users can create at most 100,000 standard topics (at most 1,000 FIFO topics). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-create-topic.html">Creating an Amazon SNS topic</a> in the <i>Amazon SNS Developer Guide</i>. This action is idempotent, so if the requester already owns a topic with the specified name, that topic\'s ARN is returned without creating a new topic.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('CreateTopic'), Version: v.literal('2010-03-31') })),
  getActionDeleteEndpoint: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteEndpoint',
      description:
        '<p>Deletes the endpoint for a device and mobile app from Amazon SNS. This action is idempotent. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. </p> <p>When you delete an endpoint that is also subscribed to a topic, then you must also unsubscribe the endpoint from the topic.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EndpointArn: v.string(),
        Action: v.literal('DeleteEndpoint'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionDeleteEndpoint: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteEndpoint',
      description:
        '<p>Deletes the endpoint for a device and mobile app from Amazon SNS. This action is idempotent. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. </p> <p>When you delete an endpoint that is also subscribed to a topic, then you must also unsubscribe the endpoint from the topic.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DeleteEndpoint'), Version: v.literal('2010-03-31') })),
  getActionDeletePlatformApplication: oc
    .route({
      method: 'GET',
      path: '/#Action=DeletePlatformApplication',
      description:
        'Deletes a platform application object for one of the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PlatformApplicationArn: v.string(),
        Action: v.literal('DeletePlatformApplication'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionDeletePlatformApplication: oc
    .route({
      method: 'POST',
      path: '/#Action=DeletePlatformApplication',
      description:
        'Deletes a platform application object for one of the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DeletePlatformApplication'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  getActionDeleteSMSSandboxPhoneNumber: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteSMSSandboxPhoneNumber',
      description:
        '<p>Deletes an Amazon Web Services account\'s verified or pending phone number from the SMS sandbox.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PhoneNumber: v.pipe(v.string(), v.regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/), v.maxCodePoints(20)),
        Action: v.literal('DeleteSMSSandboxPhoneNumber'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionDeleteSMSSandboxPhoneNumber: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteSMSSandboxPhoneNumber',
      description:
        '<p>Deletes an Amazon Web Services account\'s verified or pending phone number from the SMS sandbox.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DeleteSMSSandboxPhoneNumber'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  getActionDeleteTopic: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteTopic',
      description:
        'Deletes a topic and all its subscriptions. Deleting a topic might prevent some messages previously sent to the topic from being delivered to subscribers. This action is idempotent, so deleting a topic that does not exist does not result in an error.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TopicArn: v.string(),
        Action: v.literal('DeleteTopic'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionDeleteTopic: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteTopic',
      description:
        'Deletes a topic and all its subscriptions. Deleting a topic might prevent some messages previously sent to the topic from being delivered to subscribers. This action is idempotent, so deleting a topic that does not exist does not result in an error.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DeleteTopic'), Version: v.literal('2010-03-31') })),
  getActionGetDataProtectionPolicy: oc
    .route({
      method: 'GET',
      path: '/#Action=GetDataProtectionPolicy',
      description:
        'Retrieves the specified inline <code>DataProtectionPolicy</code> document that is stored in the specified Amazon SNS topic. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.string(),
        Action: v.literal('GetDataProtectionPolicy'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionGetDataProtectionPolicy: oc
    .route({
      method: 'POST',
      path: '/#Action=GetDataProtectionPolicy',
      description:
        'Retrieves the specified inline <code>DataProtectionPolicy</code> document that is stored in the specified Amazon SNS topic. ',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('GetDataProtectionPolicy'), Version: v.literal('2010-03-31') }),
    ),
  getActionGetEndpointAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=GetEndpointAttributes',
      description:
        'Retrieves the endpoint attributes for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EndpointArn: v.string(),
        Action: v.literal('GetEndpointAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionGetEndpointAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=GetEndpointAttributes',
      description:
        'Retrieves the endpoint attributes for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('GetEndpointAttributes'), Version: v.literal('2010-03-31') }),
    ),
  getActionGetPlatformApplicationAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=GetPlatformApplicationAttributes',
      description:
        'Retrieves the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PlatformApplicationArn: v.string(),
        Action: v.literal('GetPlatformApplicationAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionGetPlatformApplicationAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=GetPlatformApplicationAttributes',
      description:
        'Retrieves the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('GetPlatformApplicationAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  getActionGetSMSAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=GetSMSAttributes',
      description:
        '<p>Returns the settings for sending SMS messages from your Amazon Web Services account.</p> <p>These settings are set with the <code>SetSMSAttributes</code> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        attributes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        ),
        Action: v.literal('GetSMSAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionGetSMSAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=GetSMSAttributes',
      description:
        '<p>Returns the settings for sending SMS messages from your Amazon Web Services account.</p> <p>These settings are set with the <code>SetSMSAttributes</code> action.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('GetSMSAttributes'), Version: v.literal('2010-03-31') })),
  getActionGetSMSSandboxAccountStatus: oc
    .route({
      method: 'GET',
      path: '/#Action=GetSMSSandboxAccountStatus',
      description:
        '<p>Retrieves the SMS sandbox status for the calling Amazon Web Services account in the target Amazon Web Services Region.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('GetSMSSandboxAccountStatus'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionGetSMSSandboxAccountStatus: oc
    .route({
      method: 'POST',
      path: '/#Action=GetSMSSandboxAccountStatus',
      description:
        '<p>Retrieves the SMS sandbox status for the calling Amazon Web Services account in the target Amazon Web Services Region.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('GetSMSSandboxAccountStatus'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  getActionGetSubscriptionAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=GetSubscriptionAttributes',
      description: 'Returns all of the properties of a subscription.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        SubscriptionArn: v.string(),
        Action: v.literal('GetSubscriptionAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionGetSubscriptionAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=GetSubscriptionAttributes',
      description: 'Returns all of the properties of a subscription.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('GetSubscriptionAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  getActionGetTopicAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=GetTopicAttributes',
      description:
        'Returns all of the properties of a topic. Topic properties returned might differ based on the authorization of the user.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TopicArn: v.string(),
        Action: v.literal('GetTopicAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionGetTopicAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=GetTopicAttributes',
      description:
        'Returns all of the properties of a topic. Topic properties returned might differ based on the authorization of the user.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('GetTopicAttributes'), Version: v.literal('2010-03-31') })),
  getActionListEndpointsByPlatformApplication: oc
    .route({
      method: 'GET',
      path: '/#Action=ListEndpointsByPlatformApplication',
      description:
        '<p>Lists the endpoints and endpoint attributes for devices in a supported push notification service, such as GCM (Firebase Cloud Messaging) and APNS. The results for <code>ListEndpointsByPlatformApplication</code> are paginated and return a limited list of endpoints, up to 100. If additional records are available after the first page results, then a NextToken string will be returned. To receive the next page, you call <code>ListEndpointsByPlatformApplication</code> again using the NextToken string received from the previous call. When there are no more records to return, NextToken will be null. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. </p> <p>This action is throttled at 30 transactions per second (TPS).</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PlatformApplicationArn: v.string(),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListEndpointsByPlatformApplication'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionListEndpointsByPlatformApplication: oc
    .route({
      method: 'POST',
      path: '/#Action=ListEndpointsByPlatformApplication',
      description:
        '<p>Lists the endpoints and endpoint attributes for devices in a supported push notification service, such as GCM (Firebase Cloud Messaging) and APNS. The results for <code>ListEndpointsByPlatformApplication</code> are paginated and return a limited list of endpoints, up to 100. If additional records are available after the first page results, then a NextToken string will be returned. To receive the next page, you call <code>ListEndpointsByPlatformApplication</code> again using the NextToken string received from the previous call. When there are no more records to return, NextToken will be null. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. </p> <p>This action is throttled at 30 transactions per second (TPS).</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListEndpointsByPlatformApplication'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  getActionListOriginationNumbers: oc
    .route({
      method: 'GET',
      path: '/#Action=ListOriginationNumbers',
      description:
        'Lists the calling Amazon Web Services account\'s dedicated origination numbers and their metadata. For more information about origination numbers, see <a href="https://docs.aws.amazon.com/sns/latest/dg/channels-sms-originating-identities-origination-numbers.html">Origination numbers</a> in the <i>Amazon SNS Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 30 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(30),
          ),
        ),
        Action: v.literal('ListOriginationNumbers'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionListOriginationNumbers: oc
    .route({
      method: 'POST',
      path: '/#Action=ListOriginationNumbers',
      description:
        'Lists the calling Amazon Web Services account\'s dedicated origination numbers and their metadata. For more information about origination numbers, see <a href="https://docs.aws.amazon.com/sns/latest/dg/channels-sms-originating-identities-origination-numbers.html">Origination numbers</a> in the <i>Amazon SNS Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListOriginationNumbers'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  getActionListPhoneNumbersOptedOut: oc
    .route({
      method: 'GET',
      path: '/#Action=ListPhoneNumbersOptedOut',
      description:
        '<p>Returns a list of phone numbers that are opted out, meaning you cannot send SMS messages to them.</p> <p>The results for <code>ListPhoneNumbersOptedOut</code> are paginated, and each page returns up to 100 phone numbers. If additional phone numbers are available after the first page of results, then a <code>NextToken</code> string will be returned. To receive the next page, you call <code>ListPhoneNumbersOptedOut</code> again using the <code>NextToken</code> string received from the previous call. When there are no more records to return, <code>NextToken</code> will be null.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        Action: v.literal('ListPhoneNumbersOptedOut'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionListPhoneNumbersOptedOut: oc
    .route({
      method: 'POST',
      path: '/#Action=ListPhoneNumbersOptedOut',
      description:
        '<p>Returns a list of phone numbers that are opted out, meaning you cannot send SMS messages to them.</p> <p>The results for <code>ListPhoneNumbersOptedOut</code> are paginated, and each page returns up to 100 phone numbers. If additional phone numbers are available after the first page of results, then a <code>NextToken</code> string will be returned. To receive the next page, you call <code>ListPhoneNumbersOptedOut</code> again using the <code>NextToken</code> string received from the previous call. When there are no more records to return, <code>NextToken</code> will be null.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        Action: v.literal('ListPhoneNumbersOptedOut'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  getActionListPlatformApplications: oc
    .route({
      method: 'GET',
      path: '/#Action=ListPlatformApplications',
      description:
        '<p>Lists the platform application objects for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). The results for <code>ListPlatformApplications</code> are paginated and return a limited list of applications, up to 100. If additional records are available after the first page results, then a NextToken string will be returned. To receive the next page, you call <code>ListPlatformApplications</code> using the NextToken string received from the previous call. When there are no more records to return, <code>NextToken</code> will be null. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. </p> <p>This action is throttled at 15 transactions per second (TPS).</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListPlatformApplications'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionListPlatformApplications: oc
    .route({
      method: 'POST',
      path: '/#Action=ListPlatformApplications',
      description:
        '<p>Lists the platform application objects for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). The results for <code>ListPlatformApplications</code> are paginated and return a limited list of applications, up to 100. If additional records are available after the first page results, then a NextToken string will be returned. To receive the next page, you call <code>ListPlatformApplications</code> using the NextToken string received from the previous call. When there are no more records to return, <code>NextToken</code> will be null. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. </p> <p>This action is throttled at 15 transactions per second (TPS).</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListPlatformApplications'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  getActionListSMSSandboxPhoneNumbers: oc
    .route({
      method: 'GET',
      path: '/#Action=ListSMSSandboxPhoneNumbers',
      description:
        '<p>Lists the calling Amazon Web Services account\'s current verified and pending destination phone numbers in the SMS sandbox.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        Action: v.literal('ListSMSSandboxPhoneNumbers'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionListSMSSandboxPhoneNumbers: oc
    .route({
      method: 'POST',
      path: '/#Action=ListSMSSandboxPhoneNumbers',
      description:
        '<p>Lists the calling Amazon Web Services account\'s current verified and pending destination phone numbers in the SMS sandbox.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListSMSSandboxPhoneNumbers'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  getActionListSubscriptions: oc
    .route({
      method: 'GET',
      path: '/#Action=ListSubscriptions',
      description:
        "<p>Returns a list of the requester's subscriptions. Each call returns a limited list of subscriptions, up to 100. If there are more subscriptions, a <code>NextToken</code> is also returned. Use the <code>NextToken</code> parameter in a new <code>ListSubscriptions</code> call to get further results.</p> <p>This action is throttled at 30 transactions per second (TPS).</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListSubscriptions'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionListSubscriptions: oc
    .route({
      method: 'POST',
      path: '/#Action=ListSubscriptions',
      description:
        "<p>Returns a list of the requester's subscriptions. Each call returns a limited list of subscriptions, up to 100. If there are more subscriptions, a <code>NextToken</code> is also returned. Use the <code>NextToken</code> parameter in a new <code>ListSubscriptions</code> call to get further results.</p> <p>This action is throttled at 30 transactions per second (TPS).</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListSubscriptions'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  getActionListSubscriptionsByTopic: oc
    .route({
      method: 'GET',
      path: '/#Action=ListSubscriptionsByTopic',
      description:
        '<p>Returns a list of the subscriptions to a specific topic. Each call returns a limited list of subscriptions, up to 100. If there are more subscriptions, a <code>NextToken</code> is also returned. Use the <code>NextToken</code> parameter in a new <code>ListSubscriptionsByTopic</code> call to get further results.</p> <p>This action is throttled at 30 transactions per second (TPS).</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TopicArn: v.string(),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListSubscriptionsByTopic'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionListSubscriptionsByTopic: oc
    .route({
      method: 'POST',
      path: '/#Action=ListSubscriptionsByTopic',
      description:
        '<p>Returns a list of the subscriptions to a specific topic. Each call returns a limited list of subscriptions, up to 100. If there are more subscriptions, a <code>NextToken</code> is also returned. Use the <code>NextToken</code> parameter in a new <code>ListSubscriptionsByTopic</code> call to get further results.</p> <p>This action is throttled at 30 transactions per second (TPS).</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListSubscriptionsByTopic'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  getActionListTagsForResource: oc
    .route({
      method: 'GET',
      path: '/#Action=ListTagsForResource',
      description:
        'List all tags added to the specified Amazon SNS topic. For an overview, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-tags.html">Amazon SNS Tags</a> in the <i>Amazon Simple Notification Service Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        Action: v.literal('ListTagsForResource'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#Action=ListTagsForResource',
      description:
        'List all tags added to the specified Amazon SNS topic. For an overview, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-tags.html">Amazon SNS Tags</a> in the <i>Amazon Simple Notification Service Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('ListTagsForResource'), Version: v.literal('2010-03-31') }),
    ),
  getActionListTopics: oc
    .route({
      method: 'GET',
      path: '/#Action=ListTopics',
      description:
        "<p>Returns a list of the requester's topics. Each call returns a limited list of topics, up to 100. If there are more topics, a <code>NextToken</code> is also returned. Use the <code>NextToken</code> parameter in a new <code>ListTopics</code> call to get further results.</p> <p>This action is throttled at 30 transactions per second (TPS).</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListTopics'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionListTopics: oc
    .route({
      method: 'POST',
      path: '/#Action=ListTopics',
      description:
        "<p>Returns a list of the requester's topics. Each call returns a limited list of topics, up to 100. If there are more topics, a <code>NextToken</code> is also returned. Use the <code>NextToken</code> parameter in a new <code>ListTopics</code> call to get further results.</p> <p>This action is throttled at 30 transactions per second (TPS).</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListTopics'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  getActionOptInPhoneNumber: oc
    .route({
      method: 'GET',
      path: '/#Action=OptInPhoneNumber',
      description:
        '<p>Use this request to opt in a phone number that is opted out, which enables you to resume sending SMS messages to the number.</p> <p>You can opt in a phone number only once every 30 days.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        phoneNumber: v.string(),
        Action: v.literal('OptInPhoneNumber'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionOptInPhoneNumber: oc
    .route({
      method: 'POST',
      path: '/#Action=OptInPhoneNumber',
      description:
        '<p>Use this request to opt in a phone number that is opted out, which enables you to resume sending SMS messages to the number.</p> <p>You can opt in a phone number only once every 30 days.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('OptInPhoneNumber'), Version: v.literal('2010-03-31') })),
  getActionPublish: oc
    .route({
      method: 'GET',
      path: '/#Action=Publish',
      description:
        '<p>Sends a message to an Amazon SNS topic, a text message (SMS message) directly to a phone number, or a message to a mobile platform endpoint (when you specify the <code>TargetArn</code>).</p> <p>If you send a message to a topic, Amazon SNS delivers the message to each endpoint that is subscribed to the topic. The format of the message depends on the notification protocol for each subscribed endpoint.</p> <p>When a <code>messageId</code> is returned, the message is saved and Amazon SNS immediately delivers it to subscribers.</p> <p>To use the <code>Publish</code> action for publishing a message to a mobile endpoint, such as an app on a Kindle device or mobile phone, you must specify the EndpointArn for the TargetArn parameter. The EndpointArn is returned when making a call with the <code>CreatePlatformEndpoint</code> action. </p> <p>For more information about formatting messages, see <a href="https://docs.aws.amazon.com/sns/latest/dg/mobile-push-send-custommessage.html">Send Custom Platform-Specific Payloads in Messages to Mobile Devices</a>. </p> <important> <p>You can publish messages only to topics and endpoints in the same Amazon Web Services Region.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TopicArn: v.optional(v.string()),
        TargetArn: v.optional(v.string()),
        PhoneNumber: v.optional(v.string()),
        Message: v.string(),
        Subject: v.optional(v.string()),
        MessageStructure: v.optional(v.string()),
        MessageAttributes: v.optional(v.record(v.string(), MessageAttributeValueSchema)),
        MessageDeduplicationId: v.optional(v.string()),
        MessageGroupId: v.optional(v.string()),
        Action: v.literal('Publish'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionPublish: oc
    .route({
      method: 'POST',
      path: '/#Action=Publish',
      description:
        '<p>Sends a message to an Amazon SNS topic, a text message (SMS message) directly to a phone number, or a message to a mobile platform endpoint (when you specify the <code>TargetArn</code>).</p> <p>If you send a message to a topic, Amazon SNS delivers the message to each endpoint that is subscribed to the topic. The format of the message depends on the notification protocol for each subscribed endpoint.</p> <p>When a <code>messageId</code> is returned, the message is saved and Amazon SNS immediately delivers it to subscribers.</p> <p>To use the <code>Publish</code> action for publishing a message to a mobile endpoint, such as an app on a Kindle device or mobile phone, you must specify the EndpointArn for the TargetArn parameter. The EndpointArn is returned when making a call with the <code>CreatePlatformEndpoint</code> action. </p> <p>For more information about formatting messages, see <a href="https://docs.aws.amazon.com/sns/latest/dg/mobile-push-send-custommessage.html">Send Custom Platform-Specific Payloads in Messages to Mobile Devices</a>. </p> <important> <p>You can publish messages only to topics and endpoints in the same Amazon Web Services Region.</p> </important>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('Publish'), Version: v.literal('2010-03-31') })),
  getActionPublishBatch: oc
    .route({
      method: 'GET',
      path: '/#Action=PublishBatch',
      description:
        '<p>Publishes up to ten messages to the specified topic. This is a batch version of <code>Publish</code>. For FIFO topics, multiple messages within a single batch are published in the order they are sent, and messages are deduplicated within the batch and across batches for 5 minutes.</p> <p>The result of publishing each message is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of <code>200</code>.</p> <p>The maximum allowed individual message size and the maximum total payload size (the sum of the individual lengths of all of the batched messages) are both 256 KB (262,144 bytes). </p> <p>Some actions take lists of parameters. These lists are specified using the <code>param.n</code> notation. Values of <code>n</code> are integers starting from 1. For example, a parameter list with two elements looks like this: </p> <p>&amp;AttributeName.1=first</p> <p>&amp;AttributeName.2=second</p> <p>If you send a batch message to a topic, Amazon SNS publishes the batch message to each endpoint that is subscribed to the topic. The format of the batch message depends on the notification protocol for each subscribed endpoint.</p> <p>When a <code>messageId</code> is returned, the batch message is saved and Amazon SNS immediately delivers the message to subscribers.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TopicArn: v.string(),
        PublishBatchRequestEntries: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PublishBatchRequestEntrySchema),
        ),
        Action: v.literal('PublishBatch'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionPublishBatch: oc
    .route({
      method: 'POST',
      path: '/#Action=PublishBatch',
      description:
        '<p>Publishes up to ten messages to the specified topic. This is a batch version of <code>Publish</code>. For FIFO topics, multiple messages within a single batch are published in the order they are sent, and messages are deduplicated within the batch and across batches for 5 minutes.</p> <p>The result of publishing each message is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of <code>200</code>.</p> <p>The maximum allowed individual message size and the maximum total payload size (the sum of the individual lengths of all of the batched messages) are both 256 KB (262,144 bytes). </p> <p>Some actions take lists of parameters. These lists are specified using the <code>param.n</code> notation. Values of <code>n</code> are integers starting from 1. For example, a parameter list with two elements looks like this: </p> <p>&amp;AttributeName.1=first</p> <p>&amp;AttributeName.2=second</p> <p>If you send a batch message to a topic, Amazon SNS publishes the batch message to each endpoint that is subscribed to the topic. The format of the batch message depends on the notification protocol for each subscribed endpoint.</p> <p>When a <code>messageId</code> is returned, the batch message is saved and Amazon SNS immediately delivers the message to subscribers.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('PublishBatch'), Version: v.literal('2010-03-31') })),
  getActionPutDataProtectionPolicy: oc
    .route({
      method: 'GET',
      path: '/#Action=PutDataProtectionPolicy',
      description:
        'Adds or updates an inline policy document that is stored in the specified Amazon SNS topic.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.string(),
        DataProtectionPolicy: v.string(),
        Action: v.literal('PutDataProtectionPolicy'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionPutDataProtectionPolicy: oc
    .route({
      method: 'POST',
      path: '/#Action=PutDataProtectionPolicy',
      description:
        'Adds or updates an inline policy document that is stored in the specified Amazon SNS topic.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('PutDataProtectionPolicy'), Version: v.literal('2010-03-31') }),
    ),
  getActionRemovePermission: oc
    .route({
      method: 'GET',
      path: '/#Action=RemovePermission',
      description:
        "<p>Removes a statement from a topic's access control policy.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        TopicArn: v.string(),
        Label: v.string(),
        Action: v.literal('RemovePermission'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionRemovePermission: oc
    .route({
      method: 'POST',
      path: '/#Action=RemovePermission',
      description:
        "<p>Removes a statement from a topic's access control policy.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('RemovePermission'), Version: v.literal('2010-03-31') })),
  getActionSetEndpointAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=SetEndpointAttributes',
      description:
        'Sets the attributes for an endpoint for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EndpointArn: v.string(),
        Attributes: v.record(v.string(), StringSchema),
        Action: v.literal('SetEndpointAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionSetEndpointAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=SetEndpointAttributes',
      description:
        'Sets the attributes for an endpoint for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('SetEndpointAttributes'), Version: v.literal('2010-03-31') }),
    ),
  getActionSetPlatformApplicationAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=SetPlatformApplicationAttributes',
      description:
        'Sets the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. For information on configuring attributes for message delivery status, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-msg-status.html">Using Amazon SNS Application Attributes for Message Delivery Status</a>. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PlatformApplicationArn: v.string(),
        Attributes: v.record(v.string(), StringSchema),
        Action: v.literal('SetPlatformApplicationAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionSetPlatformApplicationAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=SetPlatformApplicationAttributes',
      description:
        'Sets the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. For information on configuring attributes for message delivery status, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-msg-status.html">Using Amazon SNS Application Attributes for Message Delivery Status</a>. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('SetPlatformApplicationAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  getActionSetSMSAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=SetSMSAttributes',
      description:
        '<p>Use this request to set the default settings for sending SMS messages and receiving daily SMS usage reports.</p> <p>You can override some of these settings for a single message when you use the <code>Publish</code> action with the <code>MessageAttributes.entry.N</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sms_publish-to-phone.html">Publishing to a mobile phone</a> in the <i>Amazon SNS Developer Guide</i>.</p> <note> <p>To use this operation, you must grant the Amazon SNS service principal (<code>sns.amazonaws.com</code>) permission to perform the <code>s3:ListBucket</code> action. </p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        attributes: v.record(v.string(), StringSchema),
        Action: v.literal('SetSMSAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionSetSMSAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=SetSMSAttributes',
      description:
        '<p>Use this request to set the default settings for sending SMS messages and receiving daily SMS usage reports.</p> <p>You can override some of these settings for a single message when you use the <code>Publish</code> action with the <code>MessageAttributes.entry.N</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sms_publish-to-phone.html">Publishing to a mobile phone</a> in the <i>Amazon SNS Developer Guide</i>.</p> <note> <p>To use this operation, you must grant the Amazon SNS service principal (<code>sns.amazonaws.com</code>) permission to perform the <code>s3:ListBucket</code> action. </p> </note>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('SetSMSAttributes'), Version: v.literal('2010-03-31') })),
  getActionSetSubscriptionAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=SetSubscriptionAttributes',
      description:
        'Allows a subscription owner to set an attribute of the subscription to a new value.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        SubscriptionArn: v.string(),
        AttributeName: v.string(),
        AttributeValue: v.optional(v.string()),
        Action: v.literal('SetSubscriptionAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionSetSubscriptionAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=SetSubscriptionAttributes',
      description:
        'Allows a subscription owner to set an attribute of the subscription to a new value.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('SetSubscriptionAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  getActionSetTopicAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=SetTopicAttributes',
      description:
        '<p>Allows a topic owner to set an attribute of the topic to a new value.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TopicArn: v.string(),
        AttributeName: v.string(),
        AttributeValue: v.optional(v.string()),
        Action: v.literal('SetTopicAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionSetTopicAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=SetTopicAttributes',
      description:
        '<p>Allows a topic owner to set an attribute of the topic to a new value.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('SetTopicAttributes'), Version: v.literal('2010-03-31') })),
  getActionSubscribe: oc
    .route({
      method: 'GET',
      path: '/#Action=Subscribe',
      description:
        '<p>Subscribes an endpoint to an Amazon SNS topic. If the endpoint type is HTTP/S or email, or if the endpoint and the topic are not in the same Amazon Web Services account, the endpoint owner must run the <code>ConfirmSubscription</code> action to confirm the subscription.</p> <p>You call the <code>ConfirmSubscription</code> action with the token from the subscription response. Confirmation tokens are valid for three days.</p> <p>This action is throttled at 100 transactions per second (TPS).</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TopicArn: v.string(),
        Protocol: v.string(),
        Endpoint: v.optional(v.string()),
        Attributes: v.optional(v.record(v.string(), AttributeValueSchema)),
        ReturnSubscriptionArn: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('Subscribe'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionSubscribe: oc
    .route({
      method: 'POST',
      path: '/#Action=Subscribe',
      description:
        '<p>Subscribes an endpoint to an Amazon SNS topic. If the endpoint type is HTTP/S or email, or if the endpoint and the topic are not in the same Amazon Web Services account, the endpoint owner must run the <code>ConfirmSubscription</code> action to confirm the subscription.</p> <p>You call the <code>ConfirmSubscription</code> action with the token from the subscription response. Confirmation tokens are valid for three days.</p> <p>This action is throttled at 100 transactions per second (TPS).</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('Subscribe'), Version: v.literal('2010-03-31') })),
  getActionTagResource: oc
    .route({
      method: 'GET',
      path: '/#Action=TagResource',
      description:
        '<p>Add tags to the specified Amazon SNS topic. For an overview, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-tags.html">Amazon SNS Tags</a> in the <i>Amazon SNS Developer Guide</i>.</p> <p>When you use topic tags, keep the following guidelines in mind:</p> <ul> <li> <p>Adding more than 50 tags to a topic isn\'t recommended.</p> </li> <li> <p>Tags don\'t have any semantic meaning. Amazon SNS interprets tags as character strings.</p> </li> <li> <p>Tags are case-sensitive.</p> </li> <li> <p>A new tag with a key identical to that of an existing tag overwrites the existing tag.</p> </li> <li> <p>Tagging actions are limited to 10 TPS per Amazon Web Services account, per Amazon Web Services Region. If your application requires a higher throughput, file a <a href="https://console.aws.amazon.com/support/home#/case/create?issueType=technical">technical support request</a>.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        Tags: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagSchema),
        ),
        Action: v.literal('TagResource'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionTagResource: oc
    .route({
      method: 'POST',
      path: '/#Action=TagResource',
      description:
        '<p>Add tags to the specified Amazon SNS topic. For an overview, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-tags.html">Amazon SNS Tags</a> in the <i>Amazon SNS Developer Guide</i>.</p> <p>When you use topic tags, keep the following guidelines in mind:</p> <ul> <li> <p>Adding more than 50 tags to a topic isn\'t recommended.</p> </li> <li> <p>Tags don\'t have any semantic meaning. Amazon SNS interprets tags as character strings.</p> </li> <li> <p>Tags are case-sensitive.</p> </li> <li> <p>A new tag with a key identical to that of an existing tag overwrites the existing tag.</p> </li> <li> <p>Tagging actions are limited to 10 TPS per Amazon Web Services account, per Amazon Web Services Region. If your application requires a higher throughput, file a <a href="https://console.aws.amazon.com/support/home#/case/create?issueType=technical">technical support request</a>.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('TagResource'), Version: v.literal('2010-03-31') })),
  getActionUnsubscribe: oc
    .route({
      method: 'GET',
      path: '/#Action=Unsubscribe',
      description:
        "<p>Deletes a subscription. If the subscription requires authentication for deletion, only the owner of the subscription or the topic's owner can unsubscribe, and an Amazon Web Services signature is required. If the <code>Unsubscribe</code> call does not require authentication and the requester is not the subscription owner, a final cancellation message is delivered to the endpoint, so that the endpoint owner can easily resubscribe to the topic if the <code>Unsubscribe</code> request was unintended.</p> <note> <p>Amazon SQS queue subscriptions require authentication for deletion. Only the owner of the subscription, or the owner of the topic can unsubscribe using the required Amazon Web Services signature.</p> </note> <p>This action is throttled at 100 transactions per second (TPS).</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        SubscriptionArn: v.string(),
        Action: v.literal('Unsubscribe'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionUnsubscribe: oc
    .route({
      method: 'POST',
      path: '/#Action=Unsubscribe',
      description:
        "<p>Deletes a subscription. If the subscription requires authentication for deletion, only the owner of the subscription or the topic's owner can unsubscribe, and an Amazon Web Services signature is required. If the <code>Unsubscribe</code> call does not require authentication and the requester is not the subscription owner, a final cancellation message is delivered to the endpoint, so that the endpoint owner can easily resubscribe to the topic if the <code>Unsubscribe</code> request was unintended.</p> <note> <p>Amazon SQS queue subscriptions require authentication for deletion. Only the owner of the subscription, or the owner of the topic can unsubscribe using the required Amazon Web Services signature.</p> </note> <p>This action is throttled at 100 transactions per second (TPS).</p>",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('Unsubscribe'), Version: v.literal('2010-03-31') })),
  getActionUntagResource: oc
    .route({
      method: 'GET',
      path: '/#Action=UntagResource',
      description:
        'Remove tags from the specified Amazon SNS topic. For an overview, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-tags.html">Amazon SNS Tags</a> in the <i>Amazon SNS Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        TagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
        ),
        Action: v.literal('UntagResource'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionUntagResource: oc
    .route({
      method: 'POST',
      path: '/#Action=UntagResource',
      description:
        'Remove tags from the specified Amazon SNS topic. For an overview, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-tags.html">Amazon SNS Tags</a> in the <i>Amazon SNS Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('UntagResource'), Version: v.literal('2010-03-31') })),
  getActionVerifySMSSandboxPhoneNumber: oc
    .route({
      method: 'GET',
      path: '/#Action=VerifySMSSandboxPhoneNumber',
      description:
        '<p>Verifies a destination phone number with a one-time password (OTP) for the calling Amazon Web Services account.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PhoneNumber: v.pipe(v.string(), v.regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/), v.maxCodePoints(20)),
        OneTimePassword: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(5), v.maxCodePoints(8)),
          v.description(
            'String of Origination/Destination address including phone numbers and email addresses',
          ),
        ),
        Action: v.literal('VerifySMSSandboxPhoneNumber'),
        Version: v.literal('2010-03-31'),
      }),
    ),
  postActionVerifySMSSandboxPhoneNumber: oc
    .route({
      method: 'POST',
      path: '/#Action=VerifySMSSandboxPhoneNumber',
      description:
        '<p>Verifies a destination phone number with a one-time password (OTP) for the calling Amazon Web Services account.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('VerifySMSSandboxPhoneNumber'),
        Version: v.literal('2010-03-31'),
      }),
    ),
}

import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AdvancedStatsClicksOpensSchema,
  AdvancedStatsClicksSchema,
  AdvancedStatsMailboxProviderSchema,
  AdvancedStatsOpensSchema,
  AllSegmentsResponseSchema,
  ApiKeyNameIdSchema,
  ApiKeyNameIdScopesSchema,
  AuthenticationDomainSchema,
  AutomationsLinkStatsResponseSchema,
  AutomationsResponseSchema,
  BlocksResponseSchema,
  BounceResponseSchema,
  CampaignRequestSchema,
  CampaignResponseSchema,
  CategoryStatsSchema,
  CcBccEmailObjectSchema,
  ClickTrackingSchema,
  ContactDetails2Schema,
  ContactDetails3Schema,
  ContactExportSchema,
  ContactImportSchema,
  ContactRequestSchema,
  ContactdbCustomFieldWithIdSchema,
  ContactdbListSchema,
  ContactdbRecipientCountSchema,
  ContactdbRecipientResponseSchema,
  ContactdbRecipientSchema,
  ContactdbSegmentsConditionsSchema,
  ContactdbSegmentsSchema,
  ContactdbSegmentsWithIdSchema,
  CreateIntegrationRequestSchema,
  CustomFieldDefinitionsResponseSchema,
  DesignInputSchema,
  DesignOutputSchema,
  DesignOutputSummarySchema,
  DomainAuthentication200ResponseSchema,
  DomainAuthenticationDomainSpfSchema,
  EmailActivityResponseCommonFieldsSchema,
  EnforcedTlsRequestResponseSchema,
  EventWebhookResponseSchema,
  EventWebhookUpdateOauthRequestSchema,
  FromEmailObjectSchema,
  FullSegmentSchema,
  GlobalErrorResponseSchemaSchema,
  GoogleAnalyticsSettingsSchema,
  InvalidEmailSchema,
  IpAccessResponseSchema,
  IpPoolResponseSchema,
  IpWarmupResponseSchema,
  LinkBranding200ResponseSchema,
  ListSchema,
  MailBatchIdSchema,
  MailSettingsAddressWhitelabelSchema,
  MailSettingsBouncePurgeSchema,
  MailSettingsFooterSchema,
  MailSettingsForwardBounceSchema,
  MailSettingsForwardSpamSchema,
  MailSettingsTemplateSchema,
  MetadataSchema,
  MonitorSchema,
  ParseSettingSchema,
  PartnerSettingsNewRelicSchema,
  ReplyToEmailObjectSchema,
  ReservedFieldDefinitionsResponseSchema,
  ReverseDnsSchema,
  SegmentResponseSchema,
  SegmentSummarySchema,
  SegmentWriteV2Schema,
  SelfmetadataSchema,
  SenderIDSchema,
  SenderIdRequestSchema,
  SinglesendRequestSchema,
  SinglesendResponseSchema,
  SinglesendResponseShortSchema,
  SinglesendScheduleSchema,
  SinglesendsLinkStatsResponseSchema,
  SinglesendsResponseSchema,
  SpamReportsResponseSchema,
  SsoCertificateBodySchema,
  SsoIntegrationSchema,
  SsoTeammateRequestSchema,
  SsoTeammateResponseSchema,
  SsoTeammatesPatchResponseSchema,
  StatsAdvancedGlobalStatsSchema,
  SubscriptionTrackingSettingsSchema,
  SubuserPostSchema,
  SubuserSchema,
  SubuserStatsSchema,
  SuppressionGroupRequestBaseSchema,
  SuppressionGroupSchema,
  SuppressionsRequestSchema,
  ToEmailArraySchema,
  TransactionalTemplateSchema,
  TransactionalTemplateVersionOutputSchema,
  TransactionalTemplatesTemplateLeanSchema,
  UserProfileSchema,
  UserScheduledSendStatusSchema,
  VerifiedSenderRequestSchemaSchema,
  VerifiedSenderResponseSchemaSchema,
} from './components'

export const contract = {
  getAccessSettingsActivity: oc
    .route({
      method: 'GET',
      path: '/access_settings/activity',
      tags: ['IP Access Management'],
      summary: 'Retrieve all recent access attempts',
      description:
        '**This endpoint allows you to retrieve a list of all of the IP addresses that recently attempted to access your account either through the User Interface or the API.**',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .array(
            z.object({
              allowed: z
                .boolean()
                .meta({
                  description: 'Indicates if the IP address was granted access to the account.',
                }),
              auth_method: z
                .string()
                .meta({ description: 'The authentication method used when attempting access.' }),
              first_at: z
                .int()
                .meta({
                  description:
                    'A Unix timestamp indicating when the first access attempt was made.',
                }),
              ip: z
                .string()
                .meta({ description: 'The IP addressed used during the access attempt.' }),
              last_at: z
                .int()
                .meta({
                  description:
                    'A Unix timestamp indicating when the most recent access attempt was made',
                }),
              location: z
                .string()
                .meta({
                  description: 'The geographic location from which the access attempt originated.',
                }),
            }),
          )
          .meta({
            description:
              'An array containing the IPs that recently attempted to access your account.',
          }),
      }),
    ),
  getAccessSettingsWhitelist: oc
    .route({
      method: 'GET',
      path: '/access_settings/whitelist',
      tags: ['IP Access Management'],
      summary: 'Retrieve a list of currently allowed IPs',
      description:
        '**This endpoint allows you to retrieve a list of IP addresses that are currently allowed to access your account.**\n\nEach IP address returned to you will have `created_at` and `updated_at` dates. Each IP will also be associated with an `id` that can be used to remove the address from your allow list.',
    })
    .output(IpAccessResponseSchema),
  postAccessSettingsWhitelist: oc
    .route({
      method: 'POST',
      path: '/access_settings/whitelist',
      tags: ['IP Access Management'],
      summary: 'Add one or more IPs to the allow list',
      description:
        '**This endpoint allows you to add one or more allowed IP addresses.**\n\nTo allow one or more IP addresses, pass them to this endpoint in an array. Once an IP address is added to your allow list, it will be assigned an `id` that can be used to remove the address. You can retrieve the ID associated with an IP using the "Retrieve a list of currently allowed IPs" endpoint.',
      successStatus: 201,
    })
    .input(
      z
        .object({
          ips: z
            .array(
              z.object({
                ip: z.string().meta({ description: 'An IP address that you want to allow.' }),
              }),
            )
            .meta({ description: 'An array containing the IP(s) you want to allow.' }),
        })
        .meta({
          examples: [
            { ips: [{ ip: '192.168.1.1' }, { ip: '192.*.*.*' }, { ip: '192.168.1.3/32' }] },
          ],
        }),
    )
    .output(IpAccessResponseSchema),
  deleteAccessSettingsWhitelist: oc
    .route({
      method: 'DELETE',
      path: '/access_settings/whitelist',
      tags: ['IP Access Management'],
      summary: 'Remove one or more IPs from the allow list',
      description:
        '**This endpoint allows you to remove one or more IP addresses from your list of allowed addresses.**\n\nTo remove one or more IP addresses, pass this endpoint an array containing the ID(s) associated with the IP(s) you intend to remove. You can retrieve the IDs associated with your allowed IP addresses using the "Retrieve a list of currently allowed IPs" endpoint.\n\nIt is possible to remove your own IP address, which will block access to your account. You will need to submit a [support ticket](https://sendgrid.com/docs/ui/account-and-settings/support/) if this happens. For this reason, it is important to double check that you are removing only the IPs you intend to remove when using this endpoint.',
      successStatus: 204,
    })
    .input(
      z
        .object({
          ids: z
            .array(z.int())
            .meta({
              description:
                'An array of the IDs of the IP address that you want to remove from your allow list.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ ids: [1, 2, 3] }] }),
    )
    .output(z.object({})),
  getAccessSettingsWhitelistRuleId: oc
    .route({
      method: 'GET',
      path: '/access_settings/whitelist/{rule_id}',
      tags: ['IP Access Management'],
      summary: 'Retrieve a specific allowed IP',
      description:
        '**This endpoint allows you to retreive a specific IP address that has been allowed to access your account.**\n\nYou must include the ID for the specific IP address you want to retrieve in your call. You can retrieve the IDs associated with your allowed IP addresses using the "Retrieve a  list of currently allowed IPs" endpoint.',
    })
    .input(z.object({ rule_id: z.string() }))
    .output(IpAccessResponseSchema),
  deleteAccessSettingsWhitelistRuleId: oc
    .route({
      method: 'DELETE',
      path: '/access_settings/whitelist/{rule_id}',
      tags: ['IP Access Management'],
      summary: 'Remove a specific IP from the allowed list',
      description:
        '**This endpoint allows you to remove a specific IP address from your list of allowed addresses.**\n\nWhen removing a specific IP address from your list, you must include the ID in your call.  You can retrieve the IDs associated with your allowed IP addresses using the "Retrieve a list of currently allowed IPs" endpoint.',
      successStatus: 204,
    })
    .input(z.object({ rule_id: z.string() }))
    .output(z.object({})),
  getAlerts: oc
    .route({
      method: 'GET',
      path: '/alerts',
      tags: ['Alerts'],
      summary: 'Retrieve all alerts',
      description:
        '**This endpoint allows you to retrieve all of your alerts.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. \n* Usage alerts allow you to set the threshold at which an alert will be sent.\n* Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
    })
    .output(
      z
        .array(
          z.object({
            created_at: z
              .int()
              .meta({ description: 'A Unix timestamp indicating when the alert was created.' }),
            email_to: z
              .string()
              .meta({ description: 'The email address that the alert will be sent to.' }),
            frequency: z
              .string()
              .meta({
                description:
                  'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
              })
              .exactOptional(),
            id: z.int().meta({ description: 'The ID of the alert.' }),
            percentage: z
              .int()
              .meta({
                description:
                  'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
              })
              .exactOptional(),
            type: z
              .enum(['usage_limit', 'stats_notification'])
              .meta({ description: 'The type of alert.' }),
            updated_at: z
              .int()
              .meta({
                description: 'A Unix timestamp indicating when the alert was last modified.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The list of alerts.' }),
    ),
  postAlerts: oc
    .route({
      method: 'POST',
      path: '/alerts',
      tags: ['Alerts'],
      summary: 'Create a new Alert',
      description:
        '**This endpoint allows you to create a new alert.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. There are two types of alerts that can be created with this endpoint:\n\n* `usage_limit` allows you to set the threshold at which an alert will be sent.\n* `stats_notification` allows you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
      successStatus: 201,
    })
    .input(
      z
        .object({
          email_to: z
            .email()
            .nullable()
            .meta({
              description:
                'The email address the alert will be sent to.\nExample: test@example.com',
            }),
          frequency: z
            .string()
            .meta({
              description:
                'Required for stats_notification. How frequently the alert will be sent.\nExample: daily',
            })
            .exactOptional(),
          percentage: z
            .int()
            .meta({
              description:
                'Required for usage_alert. When this usage threshold is reached, the alert will be sent.\nExample: 90',
            })
            .exactOptional(),
          type: z
            .enum(['stats_notification', 'usage_limit'])
            .meta({
              description:
                'The type of alert you want to create. Can be either usage_limit or stats_notification.\nExample: usage_limit',
            }),
        })
        .meta({
          examples: [
            { email_to: 'example@example.com', frequency: 'daily', type: 'stats_notification' },
          ],
        }),
    )
    .output(
      z.object({
        created_at: z
          .int()
          .meta({ description: 'A Unix timestamp indicating when the alert was created.' }),
        email_to: z
          .email()
          .meta({ description: 'The email address that the alert will be sent to.' }),
        frequency: z
          .string()
          .meta({
            description:
              'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
          })
          .exactOptional(),
        id: z.int().meta({ description: 'The ID of the alert.' }),
        percentage: z
          .int()
          .meta({
            description:
              '"If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
          })
          .exactOptional(),
        type: z.string().meta({ description: 'The type of alert.' }),
        updated_at: z
          .int()
          .meta({ description: 'A Unix timestamp indicating when the alert was last modified.' }),
      }),
    ),
  getAlertsAlertId: oc
    .route({
      method: 'GET',
      path: '/alerts/{alert_id}',
      tags: ['Alerts'],
      summary: 'Retrieve a specific alert',
      description:
        '**This endpoint allows you to retrieve a specific alert.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. \n* Usage alerts allow you to set the threshold at which an alert will be sent.\n* Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
    })
    .input(
      z.object({
        alert_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.object({
        created_at: z
          .int()
          .meta({ description: 'A Unix timestamp indicating when the alert was created.' }),
        email_to: z
          .string()
          .meta({ description: 'The email address that the alert will be sent to.' }),
        frequency: z
          .string()
          .meta({
            description:
              'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
          })
          .exactOptional(),
        id: z.int().meta({ description: 'The ID of the alert.' }),
        percentage: z
          .int()
          .meta({
            description:
              'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
          })
          .exactOptional(),
        type: z
          .enum(['usage_alert', 'stats_notification'])
          .meta({ description: 'The type of alert.' }),
        updated_at: z
          .int()
          .meta({ description: 'A Unix timestamp indicating when the alert was last modified.' }),
      }),
    ),
  deleteAlertsAlertId: oc
    .route({
      method: 'DELETE',
      path: '/alerts/{alert_id}',
      tags: ['Alerts'],
      summary: 'Delete an alert',
      description:
        '**This endpoint allows you to delete an alert.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. \n* Usage alerts allow you to set the threshold at which an alert will be sent.\n* Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
      successStatus: 204,
    })
    .input(
      z.object({
        alert_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({})),
  patchAlertsAlertId: oc
    .route({
      method: 'PATCH',
      path: '/alerts/{alert_id}',
      tags: ['Alerts'],
      summary: 'Update an alert',
      description:
        '**This endpoint allows you to update an alert.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. \n* Usage alerts allow you to set the threshold at which an alert will be sent.\n* Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
    })
    .input(
      z.object({
        alert_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        email_to: z
          .string()
          .meta({
            description:
              'The new email address you want your alert to be sent to.\nExample: test@example.com',
          })
          .exactOptional(),
        frequency: z
          .string()
          .meta({
            description:
              'The new frequency at which to send the stats_notification alert.\nExample: monthly',
          })
          .exactOptional(),
        percentage: z
          .int()
          .meta({
            description:
              'The new percentage threshold at which the usage_limit alert will be sent.\nExample: 90',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        created_at: z
          .int()
          .meta({ description: 'A Unix timestamp indicating when the alert was created.' }),
        email_to: z
          .string()
          .meta({ description: 'The email address that the alert will be sent to.' }),
        frequency: z
          .string()
          .meta({
            description:
              'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
          })
          .exactOptional(),
        id: z.int().meta({ description: 'The ID of the alert.' }),
        percentage: z
          .int()
          .meta({
            description:
              'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
          })
          .exactOptional(),
        type: z
          .enum(['usage_alert', 'stats_notification'])
          .meta({ description: 'The type of alert.' }),
        updated_at: z
          .int()
          .meta({ description: 'A Unix timestamp indicating when the alert was last modified.' }),
      }),
    ),
  getApiKeys: oc
    .route({
      method: 'GET',
      path: '/api_keys',
      tags: ['API Keys'],
      summary: 'Retrieve all API Keys belonging to the authenticated user',
      description:
        "**This endpoint allows you to retrieve all API Keys that belong to the authenticated user.**\n\nA successful response from this API will include all available API keys' names and IDs.\n\nFor security reasons, there is not a way to retrieve the key itself after it's created. If you lose your API key, you must create a new one. Only the \"Create API keys\" endpoint will return a key to you and only at the time of creation.\n\nAn `api_key_id` can be used to update or delete the key, as well as retrieve the key's details, such as its scopes.",
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ result: z.array(ApiKeyNameIdSchema).exactOptional() })),
  postApiKeys: oc
    .route({
      method: 'POST',
      path: '/api_keys',
      tags: ['API Keys'],
      summary: 'Create API keys',
      description:
        '**This endpoint allows you to create a new API Key for the user.**\n\nTo create your initial SendGrid API Key, you should [use the SendGrid App](https://app.sendgrid.com/settings/api_keys). Once you have created a first key with scopes to manage additional API keys, you can use this API for all other key management.\n\n> There is a limit of 100 API Keys on your account.\n\nA JSON request body containing a `name` property is required when making requests to this endpoint. If the number of maximum keys, 100, is reached, a `403` status will be returned.\n\nThough the `name` field is required, it does not need to be unique. A unique API key ID will be generated for each key you create and returned in the response body.\n\nIt is not necessary to pass a `scopes` field to the API when creating a key, but you should be aware that omitting the `scopes` field from your request will create a key with "Full Access" permissions by default.\n\nSee the [API Key Permissions List](https://sendgrid.api-docs.io/v3.0/how-to-use-the-sendgrid-v3-api/api-authorization) for all available scopes. An API key\'s scopes can be updated after creation using the "Update API keys" endpoint.',
      successStatus: 201,
    })
    .input(
      z
        .object({
          name: z.string().meta({ description: 'The name you will use to describe this API Key.' }),
          scopes: z
            .array(z.string())
            .meta({
              description: 'The individual permissions that you are giving to this API Key.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [{ name: 'My API Key', scopes: ['mail.send', 'alerts.create', 'alerts.read'] }],
        }),
    )
    .output(
      z.object({
        api_key: z.string().exactOptional(),
        api_key_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        scopes: z.array(z.string()).exactOptional(),
      }),
    ),
  getApiKeysApiKeyId: oc
    .route({
      method: 'GET',
      path: '/api_keys/{api_key_id}',
      tags: ['API Keys'],
      summary: 'Retrieve an existing API Key',
      description:
        '**This endpoint allows you to retrieve a single API key using an `api_key_id`.**\n\nThe endpoint will return a key\'s name, ID, and scopes. If the API Key ID does not, exist a `404` status will be returned.\n\nSee the [API Key Permissions List](https://sendgrid.api-docs.io/v3.0/how-to-use-the-sendgrid-v3-api/api-authorization) for all available scopes. An API key\'s scopes can be updated after creation using the "Update API keys" endpoint.',
    })
    .input(z.object({ api_key_id: z.string() }))
    .output(z.object({ result: z.array(ApiKeyNameIdScopesSchema).exactOptional() })),
  putApiKeysApiKeyId: oc
    .route({
      method: 'PUT',
      path: '/api_keys/{api_key_id}',
      tags: ['API Keys'],
      summary: 'Update API key name and scopes',
      description:
        "**This endpoint allows you to update the name and scopes of a given API key.**\n\nYou must pass this endpoint a JSON request body with a `name` field and a `scopes` array containing at least one scope. The `name` and `scopes` fields will be used to update the key associated with the `api_key_id` in the request URL.\n\nIf you need to update a key's scopes only, pass the `name` field with the key's existing name; the `name` will not be modified. If you need to update a key's name only, use the \"Update API key name\" endpoint.\n\nSee the [API Key Permissions List](https://sendgrid.api-docs.io/v3.0/how-to-use-the-sendgrid-v3-api/api-authorization) for all available scopes.",
    })
    .input(
      z.object({
        api_key_id: z.string(),
        name: z.string(),
        scopes: z.array(z.string()).exactOptional(),
      }),
    )
    .output(ApiKeyNameIdScopesSchema),
  deleteApiKeysApiKeyId: oc
    .route({
      method: 'DELETE',
      path: '/api_keys/{api_key_id}',
      tags: ['API Keys'],
      summary: 'Delete API keys',
      description:
        '**This endpoint allows you to revoke an existing API Key using an `api_key_id`**\n\nAuthentications using a revoked API Key will fail after after some small propogation delay. If the API Key ID does not exist, a `404` status will be returned.',
      successStatus: 204,
    })
    .input(z.object({ api_key_id: z.string() })),
  patchApiKeysApiKeyId: oc
    .route({
      method: 'PATCH',
      path: '/api_keys/{api_key_id}',
      tags: ['API Keys'],
      summary: 'Update API key name',
      description:
        '**This endpoint allows you to update the name of an existing API Key.**\n\nYou must pass this endpoint a JSON request body with a `name` property, which will be used to rename the key associated with the `api_key_id` passed in the URL.',
    })
    .input(
      z.object({
        api_key_id: z.string(),
        name: z.string().meta({ description: 'The new name of the API Key.' }),
      }),
    )
    .output(ApiKeyNameIdSchema),
  getAsmGroups: oc
    .route({
      method: 'GET',
      path: '/asm/groups',
      tags: ['Suppressions - Unsubscribe Groups'],
      summary: 'Retrieve all suppression groups associated with the user.',
      description:
        '**This endpoint allows you to retrieve a list of all suppression groups created by this user.**\n\nThis endpoint can also return information for multiple group IDs that you include in your request. To add a group ID to your request, simply append `?id=123456&id=123456`, with the appropriate group IDs.',
    })
    .input(
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SuppressionGroupSchema)),
  postAsmGroups: oc
    .route({
      method: 'POST',
      path: '/asm/groups',
      tags: ['Suppressions - Unsubscribe Groups'],
      summary: 'Create a new suppression group',
      description:
        '**This endpoint allows you to create a new suppression group.**\n\nTo add an email address to the suppression group, [create a Suppression](https://sendgrid.api-docs.io/v3.0/suppressions-suppressions/add-suppressions-to-a-suppression-group).',
      successStatus: 201,
    })
    .input(SuppressionGroupRequestBaseSchema)
    .output(
      z.object({
        description: z
          .string()
          .meta({ description: 'A brief description of the suppression group.' }),
        id: z.int().meta({ description: 'The ID of the suppression group.' }),
        is_default: z
          .boolean()
          .meta({ description: 'Indicates if this is the default suppression group.' }),
        name: z.string().meta({ description: 'The name of the suppression group.' }),
      }),
    ),
  getAsmGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/asm/groups/{group_id}',
      tags: ['Suppressions - Unsubscribe Groups'],
      summary: 'Get information on a single suppression group.',
      description: '**This endpoint allows you to retrieve a single suppression group.**',
    })
    .input(z.object({ group_id: z.string() }))
    .output(
      z.intersection(
        SuppressionGroupRequestBaseSchema,
        z.object({
          id: z.int().meta({ description: 'The ID of the suppression group.' }),
          last_email_sent_at: z.string().nullable().exactOptional(),
          unsubscribes: z
            .int()
            .meta({ description: 'The number of unsubscribes, or suppressions, in this group.' })
            .exactOptional(),
        }),
      ),
    ),
  deleteAsmGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/asm/groups/{group_id}',
      tags: ['Suppressions - Unsubscribe Groups'],
      summary: 'Delete a Suppression Group',
      description:
        '**This endpoint allows you to delete a suppression group.**\n\nIf a recipient uses the "one-click unsubscribe" option on an email associated with a deleted group, that recipient will be added to the global suppression list.\n\nDeleting a suppression group will remove the suppression, meaning email will once again be sent to the previously suppressed addresses. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.',
      successStatus: 204,
    })
    .input(z.object({ group_id: z.string() }))
    .output(z.object({})),
  patchAsmGroupsGroupId: oc
    .route({
      method: 'PATCH',
      path: '/asm/groups/{group_id}',
      tags: ['Suppressions - Unsubscribe Groups'],
      summary: 'Update a suppression group.',
      description: '**This endpoint allows you to update or change a suppression group.**',
      successStatus: 201,
    })
    .input(z.object({ group_id: z.string() }))
    .output(SuppressionGroupSchema),
  getAsmGroupsGroupIdSuppressions: oc
    .route({
      method: 'GET',
      path: '/asm/groups/{group_id}/suppressions',
      tags: ['Suppressions - Suppressions'],
      summary: 'Retrieve all suppressions for a suppression group',
      description:
        '**This endpoint allows you to retrieve all suppressed email addresses belonging to the given group.**',
    })
    .input(z.object({ group_id: z.string() }))
    .output(
      z
        .array(z.email())
        .meta({
          description: 'The list of email addresses belonging to the given suppression group.',
        }),
    ),
  postAsmGroupsGroupIdSuppressions: oc
    .route({
      method: 'POST',
      path: '/asm/groups/{group_id}/suppressions',
      tags: ['Suppressions - Suppressions'],
      summary: 'Add suppressions to a suppression group',
      description:
        '**This endpoint allows you to add email addresses to an unsubscribe group.**\n\nIf you attempt to add suppressions to a group that has been deleted or does not exist, the suppressions will be added to the global suppressions list.',
      successStatus: 201,
    })
    .input(
      z.object({
        group_id: z.string(),
        recipient_emails: z
          .array(z.email())
          .meta({ description: 'The array of email addresses to add or find.' }),
      }),
    )
    .output(
      z.object({
        recipient_emails: z
          .array(z.email())
          .meta({ description: 'The email addresses you added to the unsubscribe group' })
          .exactOptional(),
      }),
    ),
  postAsmGroupsGroupIdSuppressionsSearch: oc
    .route({
      method: 'POST',
      path: '/asm/groups/{group_id}/suppressions/search',
      tags: ['Suppressions - Suppressions'],
      summary: 'Search for suppressions within a group',
      description:
        '**This endpoint allows you to search a suppression group for multiple suppressions.**\n\nWhen given a list of email addresses and a group ID, this endpoint will only return the email addresses that have been unsubscribed from the given group.',
    })
    .input(
      z.object({
        group_id: z.string(),
        recipient_emails: z
          .array(z.email())
          .meta({ description: 'The array of email addresses to add or find.' }),
      }),
    )
    .output(
      z
        .array(z.email())
        .meta({
          description: 'The email address from your search that do exist in the suppression group.',
        }),
    ),
  deleteAsmGroupsGroupIdSuppressionsEmail: oc
    .route({
      method: 'DELETE',
      path: '/asm/groups/{group_id}/suppressions/{email}',
      tags: ['Suppressions - Suppressions'],
      summary: 'Delete a suppression from a suppression group',
      description:
        '**This endpoint allows you to remove a suppressed email address from the given suppression group.**\n\nRemoving an address will remove the suppression, meaning email will once again be sent to the previously suppressed addresses. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.',
      successStatus: 204,
    })
    .input(z.object({ group_id: z.string(), email: z.string() }))
    .output(z.any().nullable()),
  getAsmSuppressions: oc
    .route({
      method: 'GET',
      path: '/asm/suppressions',
      tags: ['Suppressions - Suppressions'],
      summary: 'Retrieve all suppressions',
      description: '**This endpoint allows you to retrieve a list of all suppressions.**',
    })
    .output(
      z.array(
        z.object({
          created_at: z
            .int()
            .meta({ description: 'A UNIX timestamp indicating when the suppression was created.' }),
          email: z.string().meta({ description: 'The email address that was suppressed.' }),
          group_id: z
            .int()
            .meta({
              description: 'The id of the suppression group that this email address belongs to.',
            }),
          group_name: z
            .string()
            .meta({
              description: 'The name of the suppression group that this email address belongs to.',
            }),
        }),
      ),
    ),
  postAsmSuppressionsGlobal: oc
    .route({
      method: 'POST',
      path: '/asm/suppressions/global',
      tags: ['Suppressions - Global Suppressions'],
      summary: 'Add recipient addresses to the global suppression group.',
      description:
        '**This endpoint allows you to add one or more email addresses to the global suppressions group.**',
      successStatus: 201,
    })
    .input(SuppressionsRequestSchema)
    .output(
      z.object({
        recipient_emails: z
          .array(z.email())
          .meta({ description: 'The email addresses that are globally suppressed' }),
      }),
    ),
  getAsmSuppressionsGlobalEmail: oc
    .route({
      method: 'GET',
      path: '/asm/suppressions/global/{email}',
      tags: ['Suppressions - Global Suppressions'],
      summary: 'Retrieve a Global Suppression',
      description:
        '**This endpoint allows you to retrieve a global suppression. You can also use this endpoint to confirm if an email address is already globally suppresed.**\n\nIf the email address you include in the URL path parameter `{email}` is already globally suppressed, the response will include that email address. If the address you enter for `{email}` is not globally suppressed, an empty JSON object `{}` will be returned.',
    })
    .input(z.object({ email: z.string() }))
    .output(
      z.object({
        recipient_email: z
          .email()
          .meta({
            description:
              'The email address that is globally suppressed. This will be an empty object if the email address you included in your call is not globally suppressed.',
          }),
      }),
    ),
  deleteAsmSuppressionsGlobalEmail: oc
    .route({
      method: 'DELETE',
      path: '/asm/suppressions/global/{email}',
      tags: ['Suppressions - Global Suppressions'],
      summary: 'Delete a Global Suppression',
      description:
        '**This endpoint allows you to remove an email address from the global suppressions group.**\n\nDeleting a suppression group will remove the suppression, meaning email will once again be sent to the previously suppressed addresses. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.',
      successStatus: 204,
    })
    .input(z.object({ email: z.string() }))
    .output(z.object({})),
  getAsmSuppressionsEmail: oc
    .route({
      method: 'GET',
      path: '/asm/suppressions/{email}',
      tags: ['Suppressions - Suppressions'],
      summary: 'Retrieve all suppression groups for an email address',
      description:
        '**This endpoint returns a list of all groups from which the given email address has been unsubscribed.**',
    })
    .input(z.object({ email: z.string() }))
    .output(
      z.object({
        suppressions: z
          .array(
            z.object({
              description: z
                .string()
                .meta({ description: 'The description of the suppression group.' }),
              id: z.int().meta({ description: 'The id of the suppression group.' }),
              is_default: z
                .boolean()
                .meta({
                  description: 'Indicates if the suppression group  is set as the default.',
                }),
              name: z.string().meta({ description: 'The name of the suppression group.' }),
              suppressed: z
                .boolean()
                .meta({
                  description: 'Indicates if the given email address is suppressed for this group.',
                }),
            }),
          )
          .meta({ description: 'The array of suppression groups.' }),
      }),
    ),
  getBrowsersStats: oc
    .route({
      method: 'GET',
      path: '/browsers/stats',
      tags: ['Stats'],
      summary: 'Retrieve email statistics by browser.',
      description:
        '**This endpoint allows you to retrieve your email statistics segmented by browser type.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
    })
    .input(
      z.object({
        browsers: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
        start_date: z.string(),
        end_date: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          date: z
            .string()
            .meta({ description: 'The date that the statistics were gathered.' })
            .exactOptional(),
          stats: z
            .array(
              z.object({
                metrics: AdvancedStatsClicksSchema.exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'The name of the specific segmentation.' })
                  .exactOptional(),
                type: z.string().meta({ description: 'The type of segmentation.' }).exactOptional(),
              }),
            )
            .meta({ description: 'The list of statistics.' })
            .exactOptional(),
        }),
      ),
    ),
  getCampaigns: oc
    .route({
      method: 'GET',
      path: '/campaigns',
      tags: ['Campaigns API'],
      summary: 'Retrieve all Campaigns',
      description:
        '**This endpoint allows you to retrieve a list of all of your campaigns.**\n\nReturns campaigns in reverse order they were created (newest first).\n\nReturns an empty array if no campaigns exist.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(z.object({ result: z.array(CampaignResponseSchema).exactOptional() })),
  postCampaigns: oc
    .route({
      method: 'POST',
      path: '/campaigns',
      tags: ['Campaigns API'],
      summary: 'Create a Campaign',
      description:
        '**This endpoint allows you to create a campaign.**\n\nIn order to send or schedule the campaign, you will be required to provide a subject, sender ID, content (we suggest both html and plain text), and at least one list or segment ID. This information is not required when you create a campaign.',
      successStatus: 201,
    })
    .input(CampaignRequestSchema)
    .output(CampaignResponseSchema),
  getCampaignsCampaignId: oc
    .route({
      method: 'GET',
      path: '/campaigns/{campaign_id}',
      tags: ['Campaigns API'],
      summary: 'Retrieve a single campaign',
      description: '**This endpoint allows you to retrieve a specific campaign.**',
    })
    .input(
      z.object({
        campaign_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.object({
        categories: z.array(z.string()).exactOptional(),
        custom_unsubscribe_url: z.string().exactOptional(),
        html_content: z.string().exactOptional(),
        id: z.int().exactOptional(),
        ip_pool: z.string().exactOptional(),
        list_ids: z.array(z.int()).exactOptional(),
        plain_content: z.string().exactOptional(),
        segment_ids: z.array(z.int()).exactOptional(),
        sender_id: z.int().exactOptional(),
        status: z.string().exactOptional(),
        subject: z.string().exactOptional(),
        suppression_group_id: z.int().exactOptional(),
        title: z.string().exactOptional(),
      }),
    ),
  deleteCampaignsCampaignId: oc
    .route({
      method: 'DELETE',
      path: '/campaigns/{campaign_id}',
      tags: ['Campaigns API'],
      summary: 'Delete a Campaign',
      description: '**This endpoint allows you to delete a specific campaign.**',
      successStatus: 204,
    })
    .input(
      z.object({
        campaign_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.any().nullable()),
  patchCampaignsCampaignId: oc
    .route({
      method: 'PATCH',
      path: '/campaigns/{campaign_id}',
      tags: ['Campaigns API'],
      summary: 'Update a Campaign',
      description:
        "**This endpoint allows you to update a specific campaign.**\n\nThis is especially useful if you only set up the campaign using POST /campaigns, but didn't set many of the parameters.",
    })
    .input(
      z.object({
        campaign_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        categories: z
          .array(z.string())
          .meta({ description: 'The categories you want to tag on this campaign.' }),
        html_content: z.string().meta({ description: 'The HTML content of this campaign.' }),
        plain_content: z.string().meta({ description: 'The plain content of this campaign.' }),
        subject: z.string().meta({ description: 'The subject line for your campaign.' }),
        title: z.string().meta({ description: 'The title of the campaign.' }),
      }),
    )
    .output(CampaignResponseSchema),
  getCampaignsCampaignIdSchedules: oc
    .route({
      method: 'GET',
      path: '/campaigns/{campaign_id}/schedules',
      tags: ['Campaigns API'],
      summary: 'View Scheduled Time of a Campaign',
      description:
        '**This endpoint allows you to retrieve the date and time that a campaign has been scheduled to be sent.**',
    })
    .input(
      z.object({
        campaign_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.object({
        send_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    ),
  postCampaignsCampaignIdSchedules: oc
    .route({
      method: 'POST',
      path: '/campaigns/{campaign_id}/schedules',
      tags: ['Campaigns API'],
      summary: 'Schedule a Campaign',
      description:
        "**This endpoint allows you to schedule a specific date and time for your campaign to be sent.**\n\nIf you have the flexibility, it's better to schedule mail for off-peak times. Most emails are scheduled and sent at the top of the hour or half hour. Scheduling email to avoid those times (for example, scheduling at 10:53) can result in lower deferral rates because it won't be going through our servers at the same times as everyone else's mail.",
      successStatus: 201,
    })
    .input(
      z.object({
        campaign_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        send_at: z
          .int()
          .meta({
            description:
              'The unix timestamp for the date and time you would like your campaign to be sent out.',
          }),
      }),
    )
    .output(
      z.object({
        id: z.int().meta({ description: 'The campaign ID.' }),
        send_at: z
          .int()
          .meta({ description: 'The date time you scheduled your campaign to be sent.' }),
        status: z.literal('Scheduled').meta({ description: 'The status of your campaign.' }),
      }),
    ),
  deleteCampaignsCampaignIdSchedules: oc
    .route({
      method: 'DELETE',
      path: '/campaigns/{campaign_id}/schedules',
      tags: ['Campaigns API'],
      summary: 'Unschedule a Scheduled Campaign',
      description:
        '**This endpoint allows you to unschedule a campaign that has already been scheduled to be sent.**\n\nA successful unschedule will return a 204.\nIf the specified campaign is in the process of being sent, the only option is to cancel (a different method).',
      successStatus: 204,
    })
    .input(
      z.object({
        campaign_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.any().nullable()),
  patchCampaignsCampaignIdSchedules: oc
    .route({
      method: 'PATCH',
      path: '/campaigns/{campaign_id}/schedules',
      tags: ['Campaigns API'],
      summary: 'Update a Scheduled Campaign',
      description:
        '**This endpoint allows to you change the scheduled time and date for a campaign to be sent.**',
    })
    .input(
      z.object({
        campaign_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        send_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        id: z.int().meta({ description: 'The campaign ID' }),
        send_at: z.int().meta({ description: 'The unix timestamp to send the campaign.' }),
        status: z.string().meta({ description: 'The status of the schedule.' }),
      }),
    ),
  postCampaignsCampaignIdSchedulesNow: oc
    .route({
      method: 'POST',
      path: '/campaigns/{campaign_id}/schedules/now',
      tags: ['Campaigns API'],
      summary: 'Send a Campaign',
      description:
        '**This endpoint allows you to immediately send an existing campaign.**\n\nNormally a POST request would have a body, but since this endpoint is telling us to send a resource that is already created, a request body is not needed.',
      successStatus: 201,
    })
    .input(
      z.object({
        campaign_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        status: z.string(),
      }),
    ),
  postCampaignsCampaignIdSchedulesTest: oc
    .route({
      method: 'POST',
      path: '/campaigns/{campaign_id}/schedules/test',
      tags: ['Campaigns API'],
      summary: 'Send a Test Campaign',
      description:
        '**This endpoint allows you to send a test campaign.**\n\nTo send to multiple addresses, use an array for the JSON "to" value ["one@address","two@address"]',
      successStatus: 204,
    })
    .input(
      z.object({
        campaign_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        to: z
          .email()
          .meta({ description: 'The email address that should receive the test campaign.' }),
      }),
    )
    .output(z.object({ to: z.string() })),
  getCategories: oc
    .route({
      method: 'GET',
      path: '/categories',
      tags: ['Categories'],
      summary: 'Retrieve all categories',
      description: '**This endpoint allows you to retrieve a list of all of your categories.**',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        category: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          category: z
            .string()
            .meta({ description: 'A category used to group emails by broad topic.' }),
        }),
      ),
    ),
  getCategoriesStats: oc
    .route({
      method: 'GET',
      path: '/categories/stats',
      tags: ['Categories'],
      summary: 'Retrieve Email Statistics for Categories',
      description:
        '**This endpoint allows you to retrieve all of your email statistics for each of your categories.**\n\nIf you do not define any query parameters, this endpoint will return a sum for each category in groups of 10.',
    })
    .input(
      z.object({
        start_date: z.string(),
        end_date: z.string().exactOptional(),
        categories: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(500),
          )
          .default(500)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
      }),
    )
    .output(z.array(CategoryStatsSchema)),
  getCategoriesStatsSums: oc
    .route({
      method: 'GET',
      path: '/categories/stats/sums',
      tags: ['Categories'],
      summary:
        'Retrieve sums of email stats for each category [Needs: Stats object defined, has category ID?]',
      description:
        '**This endpoint allows you to retrieve the total sum of each email statistic for every category over the given date range.**\n\nIf you do not define any query parameters, this endpoint will return a sum for each category in groups of 10.',
    })
    .input(
      z.object({
        sort_by_metric: z.string().default('delivered').exactOptional(),
        sort_by_direction: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        start_date: z.string(),
        end_date: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(5)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
      }),
    )
    .output(CategoryStatsSchema),
  getClientsStats: oc
    .route({
      method: 'GET',
      path: '/clients/stats',
      tags: ['Stats'],
      summary: 'Retrieve email statistics by client type.',
      description:
        '**This endpoint allows you to retrieve your email statistics segmented by client type.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
    })
    .input(
      z.object({
        start_date: z.string(),
        end_date: z.string().exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          date: z
            .string()
            .meta({ description: 'The date that the statistics were gathered.' })
            .exactOptional(),
          stats: z
            .array(
              z.object({
                metrics: AdvancedStatsOpensSchema.exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'The name of the specific segmentation.' })
                  .exactOptional(),
                type: z.string().meta({ description: 'The type of segmentation.' }).exactOptional(),
              }),
            )
            .meta({ description: 'The list of statistics.' })
            .exactOptional(),
        }),
      ),
    ),
  getClientsClientTypeStats: oc
    .route({
      method: 'GET',
      path: '/clients/{client_type}/stats',
      tags: ['Stats'],
      summary: 'Retrieve stats by a specific client type.',
      description:
        '**This endpoint allows you to retrieve your email statistics segmented by a specific client type.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\n## Available Client Types\n- phone\n- tablet\n- webmail\n- desktop\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
    })
    .input(
      z.object({
        client_type: z.enum(['phone', 'tablet', 'webmail', 'desktop']),
        start_date: z.string(),
        end_date: z.string().exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          date: z
            .string()
            .meta({ description: 'The date that the statistics were gathered.' })
            .exactOptional(),
          stats: z
            .array(
              z.object({
                metrics: AdvancedStatsOpensSchema.exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'The name of the specific segmentation.' })
                  .exactOptional(),
                type: z.string().meta({ description: 'The type of segmentation.' }).exactOptional(),
              }),
            )
            .meta({ description: 'The list of statistics.' })
            .exactOptional(),
        }),
      ),
    ),
  getContactdbCustomFields: oc
    .route({
      method: 'GET',
      path: '/contactdb/custom_fields',
      tags: ['Contacts API - Custom Fields'],
      summary: 'Retrieve all custom fields',
      description: '**This endpoint allows you to retrieve all custom fields.**',
    })
    .output(z.object({ custom_fields: z.array(ContactdbCustomFieldWithIdSchema) })),
  postContactdbCustomFields: oc
    .route({
      method: 'POST',
      path: '/contactdb/custom_fields',
      tags: ['Contacts API - Custom Fields'],
      summary: 'Create a Custom Field',
      description:
        '**This endpoint allows you to create a custom field.**\n\n**You can create up to 120 custom fields.**',
      successStatus: 201,
    })
    .input(
      z
        .object({ name: z.string().exactOptional(), type: z.string().exactOptional() })
        .meta({ examples: [{ name: 'pet', type: 'text' }] }),
    )
    .output(ContactdbCustomFieldWithIdSchema),
  getContactdbCustomFieldsCustomFieldId: oc
    .route({
      method: 'GET',
      path: '/contactdb/custom_fields/{custom_field_id}',
      tags: ['Contacts API - Custom Fields'],
      summary: 'Retrieve a Custom Field',
      description: '**This endpoint allows you to retrieve a custom field by ID.**',
    })
    .input(
      z.object({
        custom_field_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ContactdbCustomFieldWithIdSchema),
  deleteContactdbCustomFieldsCustomFieldId: oc
    .route({
      method: 'DELETE',
      path: '/contactdb/custom_fields/{custom_field_id}',
      tags: ['Contacts API - Custom Fields'],
      summary: 'Delete a Custom Field',
      description: '**This endpoint allows you to delete a custom field by ID.**',
      successStatus: 202,
    })
    .input(
      z.object({
        custom_field_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(GlobalErrorResponseSchemaSchema),
  getContactdbLists: oc
    .route({
      method: 'GET',
      path: '/contactdb/lists',
      tags: ['Contacts API - Lists'],
      summary: 'Retrieve all lists',
      description:
        "**This endpoint allows you to retrieve all of your recipient lists. If you don't have any lists, an empty array will be returned.**",
    })
    .output(z.object({ lists: z.array(ContactdbListSchema) })),
  postContactdbLists: oc
    .route({
      method: 'POST',
      path: '/contactdb/lists',
      tags: ['Contacts API - Lists'],
      summary: 'Create a List',
      description: '**This endpoint allows you to create a list for your recipients.**',
      successStatus: 201,
    })
    .input(z.object({ name: z.string() }).meta({ examples: [{ name: 'your list name' }] }))
    .output(ContactdbListSchema),
  deleteContactdbLists: oc
    .route({
      method: 'DELETE',
      path: '/contactdb/lists',
      tags: ['Contacts API - Lists'],
      summary: 'Delete Multiple lists',
      description: '**This endpoint allows you to delete multiple recipient lists.**',
      successStatus: 204,
    })
    .input(z.array(z.int()).meta({ examples: [[1, 2, 3, 4]] }))
    .output(z.any().nullable()),
  getContactdbListsListId: oc
    .route({
      method: 'GET',
      path: '/contactdb/lists/{list_id}',
      tags: ['Contacts API - Lists'],
      summary: 'Retrieve a single list',
      description: '**This endpoint allows you to retrieve a single recipient list.**',
    })
    .input(z.object({ list_id: z.string() }))
    .output(ContactdbListSchema),
  deleteContactdbListsListId: oc
    .route({
      method: 'DELETE',
      path: '/contactdb/lists/{list_id}',
      tags: ['Contacts API - Lists'],
      summary: 'Delete a List',
      description:
        '**This endpoint allows you to delete a specific recipient list with the given ID.**',
      successStatus: 202,
    })
    .input(
      z.object({
        list_id: z.string(),
        delete_contacts: z
          .stringbool()
          .pipe(z.union([z.literal(true), z.literal(false)]))
          .exactOptional(),
      }),
    )
    .output(z.any().nullable()),
  patchContactdbListsListId: oc
    .route({
      method: 'PATCH',
      path: '/contactdb/lists/{list_id}',
      tags: ['Contacts API - Lists'],
      summary: 'Update a List',
      description:
        '**This endpoint allows you to update the name of one of your recipient lists.**',
    })
    .input(
      z.object({
        list_id: z.string(),
        name: z.string().meta({ description: 'The new name for your list. ' }),
      }),
    )
    .output(
      z.object({
        id: z.int().meta({ description: 'The ID of the list' }).exactOptional(),
        name: z.string().meta({ description: 'The new name for the list' }).exactOptional(),
        recipient_count: z
          .int()
          .meta({ description: 'The number of recipients on the list' })
          .exactOptional(),
      }),
    ),
  getContactdbListsListIdRecipients: oc
    .route({
      method: 'GET',
      path: '/contactdb/lists/{list_id}/recipients',
      tags: ['Contacts API - Lists'],
      summary: 'Retrieve all recipients on a List',
      description:
        '**This endpoint allows you to retrieve all recipients on the list with the given ID.**',
    })
    .input(
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ recipients: z.array(ContactdbRecipientSchema).exactOptional() })),
  postContactdbListsListIdRecipients: oc
    .route({
      method: 'POST',
      path: '/contactdb/lists/{list_id}/recipients',
      tags: ['Contacts API - Lists'],
      summary: 'Add Multiple Recipients to a List',
      description:
        '**This endpoint allows you to add multiple recipients to a list.**\n\nAdds existing recipients to a list, passing in the recipient IDs to add. Recipient IDs should be passed exactly as they are returned from recipient endpoints.',
      successStatus: 201,
    })
    .input(
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.any().nullable()),
  postContactdbListsListIdRecipientsRecipientId: oc
    .route({
      method: 'POST',
      path: '/contactdb/lists/{list_id}/recipients/{recipient_id}',
      tags: ['Contacts API - Lists'],
      summary: 'Add a Single Recipient to a List',
      description: '**This endpoint allows you to add a single recipient to a list.**',
      successStatus: 201,
    })
    .input(
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        recipient_id: z.string(),
      }),
    )
    .output(z.any().nullable()),
  deleteContactdbListsListIdRecipientsRecipientId: oc
    .route({
      method: 'DELETE',
      path: '/contactdb/lists/{list_id}/recipients/{recipient_id}',
      tags: ['Contacts API - Lists'],
      summary: 'Delete a Single Recipient from a Single List',
      description: '**This endpoint allows you to delete a single recipient from a list.**',
      successStatus: 204,
    })
    .input(
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        recipient_id: z.string(),
      }),
    )
    .output(z.any().nullable()),
  getContactdbRecipients: oc
    .route({
      method: 'GET',
      path: '/contactdb/recipients',
      tags: ['Contacts API - Recipients'],
      summary: 'Retrieve recipients',
      description:
        '**This endpoint allows you to retrieve all of your Marketing Campaigns recipients.**\n\nBatch deletion of a page makes it possible to receive an empty page of recipients before reaching the end of\nthe list of recipients. To avoid this issue; iterate over pages until a 404 is retrieved.',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ recipients: z.array(z.object({})) })),
  postContactdbRecipients: oc
    .route({
      method: 'POST',
      path: '/contactdb/recipients',
      tags: ['Contacts API - Recipients'],
      summary: 'Add recipients',
      description:
        '**This endpoint allows you to add a Marketing Campaigns recipient.**\n\nYou can add custom field data as a parameter on this endpoint. We have provided an example using some of the default custom fields SendGrid provides.\n\nThe rate limit is three requests every 2 seconds. You can upload 1000  contacts per request. So the maximum upload rate is 1500 recipients per second.',
      successStatus: 201,
    })
    .input(
      z
        .array(
          z.object({
            age: z.int().exactOptional(),
            email: z.email().meta({ description: 'The email address of the recipient.' }),
            first_name: z
              .string()
              .meta({ description: 'The first name of the recipient.' })
              .exactOptional(),
            last_name: z
              .string()
              .meta({ description: 'The last name of the recipient.' })
              .exactOptional(),
          }),
        )
        .meta({
          examples: [
            [
              { age: 25, email: 'example@example.com', first_name: '', last_name: 'User' },
              { age: 25, email: 'example2@example.com', first_name: 'Example', last_name: 'User' },
            ],
          ],
        }),
    )
    .output(ContactdbRecipientResponseSchema),
  deleteContactdbRecipients: oc
    .route({
      method: 'DELETE',
      path: '/contactdb/recipients',
      tags: ['Contacts API - Recipients'],
      summary: 'Delete Recipients',
      description:
        '**This endpoint allows you to deletes one or more recipients.**\n\nThe body of an API call to this endpoint must include an array of recipient IDs of the recipients you want to delete.',
    })
    .input(z.array(z.string()).meta({ examples: [['recipient_id1', 'recipient_id2']] }))
    .output(z.object({})),
  patchContactdbRecipients: oc
    .route({
      method: 'PATCH',
      path: '/contactdb/recipients',
      tags: ['Contacts API - Recipients'],
      summary: 'Update Recipient',
      description:
        '**This endpoint allows you to update one or more recipients.**\n\nThe body of an API call to this endpoint must include an array of one or more recipient objects.\n\nIt is of note that you can add custom field data as parameters on recipient objects. We have provided an example using some of the default custom fields SendGrid provides.',
      successStatus: 201,
    })
    .input(
      z
        .array(
          z.object({
            email: z.email(),
            first_name: z
              .string()
              .meta({
                description:
                  'The first name of the recipient. This is one of the default custom fields.',
              })
              .exactOptional(),
            last_name: z
              .string()
              .meta({
                description:
                  'The last name of the recipient. This is one of the default custom fields.',
              })
              .exactOptional(),
          }),
        )
        .meta({
          examples: [[{ email: 'jones@example.com', first_name: 'Guy', last_name: 'Jones' }]],
        }),
    )
    .output(ContactdbRecipientResponseSchema),
  getContactdbRecipientsBillableCount: oc
    .route({
      method: 'GET',
      path: '/contactdb/recipients/billable_count',
      tags: ['Contacts API - Recipients'],
      summary: 'Retrieve the count of billable recipients',
      description:
        '**This endpoint allows you to retrieve the number of Marketing Campaigns recipients that you will be billed for.**\n\nYou are billed for marketing campaigns based on the highest number of recipients you have had in your account at one time. This endpoint will allow you to know the current billable count value.',
    })
    .output(ContactdbRecipientCountSchema),
  getContactdbRecipientsCount: oc
    .route({
      method: 'GET',
      path: '/contactdb/recipients/count',
      tags: ['Contacts API - Recipients'],
      summary: 'Retrieve a Count of Recipients',
      description:
        '**This endpoint allows you to retrieve the total number of Marketing Campaigns recipients.**',
    })
    .output(ContactdbRecipientCountSchema),
  getContactdbRecipientsSearch: oc
    .route({
      method: 'GET',
      path: '/contactdb/recipients/search',
      tags: ['Contacts API - Recipients'],
      summary: 'Search recipients',
      description:
        "**This endpoint allows you to perform a search on all of your Marketing Campaigns recipients.**\n\nfield_name:\n\n* is a variable that is substituted for your actual custom field name from your recipient.\n* Text fields must be url-encoded. Date fields are searchable only by unix timestamp (e.g. 2/2/2015 becomes 1422835200)\n* If field_name is a 'reserved' date field, such as created_at or updated_at, the system will internally convert\nyour epoch time to a date range encompassing the entire day. For example, an epoch time of 1422835600 converts to\nMon, 02 Feb 2015 00:06:40 GMT, but internally the system will search from Mon, 02 Feb 2015 00:00:00 GMT through\nMon, 02 Feb 2015 23:59:59 GMT.",
    })
    .input(z.object({ '{field_name}': z.string().exactOptional() }))
    .output(z.object({ recipients: z.array(ContactdbRecipientSchema).exactOptional() })),
  postContactdbRecipientsSearch: oc
    .route({
      method: 'POST',
      path: '/contactdb/recipients/search',
      tags: ['Contacts API - Recipients'],
      summary: 'Search recipients',
      description:
        '<p>\n  Search using segment conditions without actually creating a segment.\n  Body contains a JSON object with <code>conditions</code>, a list of conditions as described below, and an optional <code>list_id</code>, which is a valid list ID for a list to limit the search on.\n</p>\n\n<p>\n  Valid operators for create and update depend on the type of the field for which you are searching.\n</p>\n\n<ul>\n  <li>Dates:\n    <ul>\n      <li>"eq", "ne", "lt" (before), "gt" (after)\n        <ul>\n          <li>You may use MM/DD/YYYY for day granularity or an epoch for second granularity.</li>\n        </ul>\n      </li>\n      <li>"empty", "not_empty"</li>\n      <li>"is within"\n        <ul>\n          <li>You may use an <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601 date format</a> or the # of days.</li>\n        </ul>\n      </li>\n    </ul>\n  </li>\n  <li>Text: "contains", "eq" (is - matches the full field), "ne" (is not - matches any field where the entire field is not the condition value), "empty", "not_empty"</li>\n  <li>Numbers: "eq", "lt", "gt", "empty", "not_empty"</li>\n  <li>Email Clicks and Opens: "eq" (opened), "ne" (not opened)</li>\n</ul>\n\n<p>\n  Field values must all be a string.\n</p>\n\n<p>\n  Search conditions using "eq" or "ne" for email clicks and opens should provide a "field" of either <code>clicks.campaign_identifier</code> or <code>opens.campaign_identifier</code>.\n  The condition value should be a string containing the id of a completed campaign.\n</p>\n\n<p>\n  Search conditions list may contain multiple conditions, joined by an "and" or "or" in the "and_or" field.\n  The first condition in the conditions list must have an empty "and_or", and subsequent conditions must all specify an "and_or".\n</p>',
    })
    .input(
      z.object({ conditions: z.array(z.any()), list_id: z.int32() }).meta({
        examples: [
          {
            conditions: [
              { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
              { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
              { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
              { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
            ],
            list_id: -27497588,
          },
        ],
      }),
    )
    .output(
      z.object({
        recipient_count: z.int().exactOptional(),
        recipients: z
          .array(
            z.object({
              created_at: z.int().exactOptional(),
              custom_fields: z
                .array(
                  z.object({
                    id: z.int().exactOptional(),
                    name: z.string().exactOptional(),
                    type: z.string().exactOptional(),
                    value: z.union([z.int(), z.string()]).exactOptional(),
                  }),
                )
                .exactOptional(),
              email: z.string().exactOptional(),
              first_name: z.string().exactOptional(),
              id: z.string().exactOptional(),
              last_clicked: z.int().exactOptional(),
              last_emailed: z.int().exactOptional(),
              last_opened: z.int().exactOptional(),
              updated_at: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  getContactdbRecipientsRecipientId: oc
    .route({
      method: 'GET',
      path: '/contactdb/recipients/{recipient_id}',
      tags: ['Contacts API - Recipients'],
      summary: 'Retrieve a single recipient',
      description:
        '**This endpoint allows you to retrieve a single recipient by ID from your contact database.**',
    })
    .input(z.object({ recipient_id: z.string() }))
    .output(ContactdbRecipientSchema),
  deleteContactdbRecipientsRecipientId: oc
    .route({
      method: 'DELETE',
      path: '/contactdb/recipients/{recipient_id}',
      tags: ['Contacts API - Recipients'],
      summary: 'Delete a Recipient',
      description:
        '**This endpoint allows you to delete a single recipient with the given ID from your contact database.**\n\n> Use this to permanently delete your recipients from all of your contact lists and all segments if required by applicable law.',
      successStatus: 204,
    })
    .input(z.object({ recipient_id: z.string() }))
    .output(z.object({})),
  getContactdbRecipientsRecipientIdLists: oc
    .route({
      method: 'GET',
      path: '/contactdb/recipients/{recipient_id}/lists',
      tags: ['Contacts API - Recipients'],
      summary: 'Retrieve the lists that a recipient is on',
      description:
        '**This endpoint allows you to retrieve the lists that a given recipient belongs to.**\n\nEach recipient can be on many lists. This endpoint gives you all of the lists that any one recipient has been added to.',
    })
    .input(z.object({ recipient_id: z.string() }))
    .output(z.object({ lists: z.array(ContactdbListSchema).exactOptional() })),
  getContactdbReservedFields: oc
    .route({
      method: 'GET',
      path: '/contactdb/reserved_fields',
      tags: ['Contacts API - Custom Fields'],
      summary: 'Retrieve reserved fields',
      description:
        "**This endpoint allows you to list all fields that are reserved and can't be used for custom field names.**",
    })
    .output(
      z.object({
        reserved_fields: z
          .array(z.object({ name: z.string().exactOptional(), type: z.string().exactOptional() }))
          .exactOptional(),
      }),
    ),
  getContactdbSegments: oc
    .route({
      method: 'GET',
      path: '/contactdb/segments',
      tags: ['Contacts API - Segments'],
      summary: 'Retrieve all segments',
      description: '**This endpoint allows you to retrieve all of your segments.**',
    })
    .output(z.object({ segments: z.array(ContactdbSegmentsSchema) })),
  postContactdbSegments: oc
    .route({
      method: 'POST',
      path: '/contactdb/segments',
      tags: ['Contacts API - Segments'],
      summary: 'Create a Segment',
      description:
        '**This endpoint allows you to create a new segment.**\n\n\n  Valid operators for create and update depend on the type of the field for which you are searching.\n\n**Dates**\n- "eq", "ne", "lt" (before), "gt" (after)\n    - You may use MM/DD/YYYY for day granularity or an epoch for second granularity.\n- "empty", "not_empty"\n- "is within"\n    - You may use an [ISO 8601 date format](https://en.wikipedia.org/wiki/ISO_8601) or the # of days.\n\n**Text**\n- "contains"\n- "eq" (is/equals - matches the full field)\n- "ne" (is not/not equals - matches any field where the entire field is not the condition value)\n- "empty"\n- "not_empty"\n\n**Numbers**\n- "eq" (is/equals)\n- "lt" (is less than)\n- "gt" (is greater than)\n- "empty"\n- "not_empty"\n\n**Email Clicks and Opens**\n- "eq" (opened)\n- "ne" (not opened)\n\nAll field values must be a string.\n\n\nConditions using "eq" or "ne" for email clicks and opens should provide a "field" of either `clicks.campaign_identifier` or `opens.campaign_identifier`.\nThe condition value should be a string containing the id of a completed campaign.\n\n\nThe conditions list may contain multiple conditions, joined by an "and" or "or" in the "and_or" field.\n\nThe first condition in the conditions list must have an empty "and_or", and subsequent conditions must all specify an "and_or".',
    })
    .input(ContactdbSegmentsSchema)
    .output(ContactdbSegmentsWithIdSchema),
  getContactdbSegmentsSegmentId: oc
    .route({
      method: 'GET',
      path: '/contactdb/segments/{segment_id}',
      tags: ['Contacts API - Segments'],
      summary: 'Retrieve a segment',
      description: '**This endpoint allows you to retrieve a single segment with the given ID.**',
    })
    .input(z.object({ segment_id: z.string() }))
    .output(ContactdbSegmentsSchema),
  deleteContactdbSegmentsSegmentId: oc
    .route({
      method: 'DELETE',
      path: '/contactdb/segments/{segment_id}',
      tags: ['Contacts API - Segments'],
      summary: 'Delete a segment',
      description:
        '**This endpoint allows you to delete a segment from your recipients database.**\n\nYou also have the option to delete all the contacts from your Marketing Campaigns recipient database who were in this segment.',
      successStatus: 204,
    })
    .input(z.object({ segment_id: z.string(), delete_contacts: z.stringbool().exactOptional() }))
    .output(z.any().nullable()),
  patchContactdbSegmentsSegmentId: oc
    .route({
      method: 'PATCH',
      path: '/contactdb/segments/{segment_id}',
      tags: ['Contacts API - Segments'],
      summary: 'Update a segment',
      description: '**This endpoint allows you to update a segment.**',
    })
    .input(
      z.object({
        segment_id: z.string(),
        conditions: z
          .array(ContactdbSegmentsConditionsSchema)
          .meta({ description: 'The conditions by which this segment should be created.' })
          .exactOptional(),
        list_id: z
          .number()
          .meta({ description: 'The list ID you would like this segment to be built from.' })
          .exactOptional(),
        name: z.string(),
      }),
    )
    .output(ContactdbSegmentsSchema),
  getContactdbSegmentsSegmentIdRecipients: oc
    .route({
      method: 'GET',
      path: '/contactdb/segments/{segment_id}/recipients',
      tags: ['Contacts API - Segments'],
      summary: 'Retrieve recipients on a segment',
      description:
        '**This endpoint allows you to retrieve all of the recipients in a segment with the given ID.**',
    })
    .input(
      z.object({
        segment_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ recipients: z.array(ContactdbRecipientSchema) })),
  getContactdbStatus: oc
    .route({
      method: 'GET',
      path: '/contactdb/status',
      tags: ['Contacts API - Recipients'],
      summary: 'Get Recipient Upload Status',
      description:
        '**This endpoint allows you to check the upload status of a Marketing Campaigns recipient.**',
    })
    .output(
      z.object({
        status: z
          .array(
            z.object({
              '': z.string().exactOptional(),
              id: z
                .string()
                .default('')
                .meta({
                  description:
                    'Valid values are "worker_delay" and "worker_delay_seconds" (the second value appears only if "worker_delay" has a value of "delayed").',
                })
                .exactOptional(),
              value: z
                .string()
                .default('')
                .meta({
                  description:
                    'Valid values for the ID "worker_delay" are "OK" or "Delayed". Valid values for the ID "worker_delay_seconds" is the time of delay to upload.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  getDesigns: oc
    .route({
      method: 'GET',
      path: '/designs',
      tags: ['Designs API'],
      summary: 'List Designs',
      description:
        '**This endpoint allows you to retrieve a list of designs already stored in your Design Library**.\n\nA GET request to `/designs` will return a list of your existing designs. This endpoint will not return the pre-built Twilio SendGrid designs. Pre-built designs can be retrieved using the `/designs/pre-builts` endpoint, which is detailed below.\n\nBy default, you will receive 100 results per request; however, you can modify the number of results returned by passing an integer to the `page_size` query parameter.',
    })
    .input(
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        summary: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        _metadata: MetadataSchema.exactOptional(),
        result: z.array(DesignOutputSummarySchema).exactOptional(),
      }),
    ),
  postDesigns: oc
    .route({
      method: 'POST',
      path: '/designs',
      tags: ['Designs API'],
      summary: 'Create Design',
      description:
        '**This endpoint allows you to create a new design**.\n\nYou can add a new design by passing data, including a string of HTML email content, to `/designs`. When creating designs from scratch, be aware of the styling constraints inherent to many email clients. For a list of best practices, see our guide to [Cross-Platform Email Design](https://sendgrid.com/docs/ui/sending-email/cross-platform-html-design/).\n\nThe Design Library can also convert your design’s HTML elements into drag and drop modules that are editable in the Designs Library user interface. For more, visit the [Design and Code Editor documentation](https://sendgrid.com/docs/ui/sending-email/editor/#drag--drop-markup).\n\nBecause the `/designs` endpoint makes it easy to add designs, you can create a design with your preferred tooling or migrate designs you already own without relying on the Design Library UI.',
      successStatus: 201,
    })
    .input(DesignInputSchema)
    .output(DesignOutputSchema),
  getDesignsPreBuilts: oc
    .route({
      method: 'GET',
      path: '/designs/pre-builts',
      tags: ['Designs API'],
      summary: 'List SendGrid Pre-built Designs',
      description:
        '**This endpoint allows you to retrieve a list of pre-built designs provided by Twilio SendGrid**.\n\nUnlike the `/designs` endpoint where *your* designs are stored, a GET request made to `designs/pre-builts` will retrieve a list of the pre-built Twilio SendGrid designs. This endpoint will not return the designs stored in your Design Library.\n\nBy default, you will receive 100 results per request; however, you can modify the number of results returned by passing an integer to the `page_size` query parameter.\n\nThis endpoint is useful for retrieving the IDs of Twilio SendGrid designs that you want to duplicate and modify.',
    })
    .input(
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        summary: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        _metadata: MetadataSchema.exactOptional(),
        result: z.array(DesignOutputSummarySchema).exactOptional(),
      }),
    ),
  getDesignsPreBuiltsId: oc
    .route({
      method: 'GET',
      path: '/designs/pre-builts/{id}',
      tags: ['Designs API'],
      summary: 'Get SendGrid Pre-built Design',
      description:
        '**This endpoint allows you to retrieve a single pre-built design**.\n\nA GET request to `/designs/pre-builts/{id}` will retrieve details about a specific pre-built design.\n\nThis endpoint is valuable when retrieving details about a pre-built design that you wish to duplicate and modify.',
    })
    .input(z.object({ id: z.uuid() }))
    .output(DesignOutputSchema),
  postDesignsPreBuiltsId: oc
    .route({
      method: 'POST',
      path: '/designs/pre-builts/{id}',
      tags: ['Designs API'],
      summary: 'Duplicate SendGrid Pre-built Design',
      description:
        '**This endpoint allows you to duplicate one of the pre-built Twilio SendGrid designs**.\n\nLike duplicating one of your existing designs, you are not required to pass any data in the body of a request to this endpoint. If you choose to leave the `name` field blank, your duplicate will be assigned the name of the design it was copied from with the text "Duplicate: " prepended to it. This name change is only a convenience, as the duplicate design will be assigned a unique ID that differentiates it from your other designs. You can retrieve the IDs for Twilio SendGrid pre-built designs using the "List SendGrid Pre-built Designs" endpoint.\n\nYou can modify your duplicate’s name at the time of creation by passing an updated value to the `name` field when making the initial request.\nMore on retrieving design IDs can be found above.',
    })
    .input(
      z.object({
        id: z.uuid(),
        editor: z
          .enum(['code', 'design'])
          .meta({ description: 'The editor used in the UI.' })
          .exactOptional(),
        name: z
          .string()
          .default('Duplicate: <original design name>')
          .meta({ description: 'The name of the new design.' })
          .exactOptional(),
      }),
    )
    .output(DesignOutputSchema),
  getDesignsId: oc
    .route({
      method: 'GET',
      path: '/designs/{id}',
      tags: ['Designs API'],
      summary: 'Get Design',
      description:
        '**This endpoint allows you to retrieve a single design**.\n\nA GET request to `/designs/{id}` will retrieve details about a specific design in your Design Library.\n\nThis endpoint is valuable when retrieving information stored in a field that you wish to update using a PATCH request.',
    })
    .input(z.object({ id: z.uuid() }))
    .output(DesignOutputSchema),
  postDesignsId: oc
    .route({
      method: 'POST',
      path: '/designs/{id}',
      tags: ['Designs API'],
      summary: 'Duplicate Design',
      description:
        '**This endpoint allows you to duplicate one of your existing designs**.\n\nModifying an existing design is often the easiest way to create something new.\n\nYou are not required to pass any data in the body of a request to this endpoint. If you choose to leave the `name` field blank, your duplicate will be assigned the name of the design it was copied from with the text "Duplicate: " prepended to it. This name change is only a convenience, as the duplicate will be assigned a unique ID that differentiates it from your other designs.\n\nYou can modify your duplicate’s name at the time of creation by passing an updated value to the `name` field when making the initial request.\nMore on retrieving design IDs can be found below.',
      successStatus: 201,
    })
    .input(
      z.object({
        id: z.uuid(),
        editor: z
          .enum(['code', 'design'])
          .meta({ description: 'The editor used in the UI.' })
          .exactOptional(),
        name: z
          .string()
          .default('Duplicate: <original design name>')
          .meta({ description: 'The name of the new design.' })
          .exactOptional(),
      }),
    )
    .output(DesignOutputSchema),
  deleteDesignsId: oc
    .route({
      method: 'DELETE',
      path: '/designs/{id}',
      tags: ['Designs API'],
      summary: 'Delete Design',
      description:
        '**This endpoint allows you to delete a single design**.\n\nBe sure to check the ID of the design you intend to delete before making this request; deleting a design is a permanent action.',
      successStatus: 204,
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({})),
  patchDesignsId: oc
    .route({
      method: 'PATCH',
      path: '/designs/{id}',
      tags: ['Designs API'],
      summary: 'Update Design',
      description:
        '**This endpoint allows you to edit a design**.\n\nThe Design API supports PATCH requests, which allow you to make partial updates to a single design. Passing data to a specific field will update only the data stored in that field; all other fields will be unaltered.\n\nFor example, updating a design\'s name requires that you make a PATCH request to this endpoint with data specified for the `name` field only.\n\n```\n{\n    "name": "<Updated Name>"\n}\n```',
    })
    .input(
      z.object({
        id: z.uuid(),
        categories: z
          .array(z.string().max(255))
          .max(10)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The list of categories applied to the design' })
          .exactOptional(),
        generate_plain_content: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
          })
          .exactOptional(),
        html_content: z
          .string()
          .max(1048576)
          .meta({ description: 'The HTML content of the Design.' })
          .exactOptional(),
        name: z
          .string()
          .max(100)
          .default('My Design')
          .meta({ description: 'Name of the Design.' })
          .exactOptional(),
        plain_content: z
          .string()
          .max(1048576)
          .default('<generated from html_content if left empty>')
          .meta({ description: 'Plain text content of the Design.' })
          .exactOptional(),
        subject: z
          .string()
          .max(5000)
          .meta({ description: 'Subject of the Design.' })
          .exactOptional(),
      }),
    )
    .output(DesignOutputSchema),
  getDevicesStats: oc
    .route({
      method: 'GET',
      path: '/devices/stats',
      tags: ['Stats'],
      summary: 'Retrieve email statistics by device type.',
      description:
        '**This endpoint allows you to retrieve your email statistics segmented by the device type.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\n## Available Device Types\n| **Device** | **Description** | **Example** |\n|---|---|---|\n| Desktop | Email software on desktop computer. | I.E., Outlook, Sparrow, or Apple Mail. |\n| Webmail |\tA web-based email client. | I.E., Yahoo, Google, AOL, or Outlook.com. |\n| Phone | A smart phone. | iPhone, Android, Blackberry, etc.\n| Tablet | A tablet computer. | iPad, android based tablet, etc. |\n| Other | An unrecognized device. |\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
        start_date: z.string(),
        end_date: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          date: z
            .string()
            .meta({ description: 'The date that the statistics were gathered.' })
            .exactOptional(),
          stats: z
            .array(
              z.object({
                metrics: AdvancedStatsOpensSchema.exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'The name of the specific segmentation.' })
                  .exactOptional(),
                type: z.string().meta({ description: 'The type of segmentation.' }).exactOptional(),
              }),
            )
            .meta({ description: 'The list of statistics.' })
            .exactOptional(),
        }),
      ),
    ),
  getGeoStats: oc
    .route({
      method: 'GET',
      path: '/geo/stats',
      tags: ['Stats'],
      summary: 'Retrieve email statistics by country and state/province.',
      description:
        '**This endpoint allows you to retrieve your email statistics segmented by country and state/province.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [User Guide](https://sendgrid.com/docs/User_Guide/Statistics/index.html).',
    })
    .input(
      z.object({
        country: z.enum(['US', 'CA']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
        start_date: z.string(),
        end_date: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          date: z
            .string()
            .meta({ description: 'The date that the statistics were gathered.' })
            .exactOptional(),
          stats: z
            .array(
              z.object({
                metrics: AdvancedStatsClicksOpensSchema.exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'The name of the specific segmentation.' })
                  .exactOptional(),
                type: z.string().meta({ description: 'The type of segmentation.' }).exactOptional(),
              }),
            )
            .meta({ description: 'The list of statistics.' })
            .exactOptional(),
        }),
      ),
    ),
  getIps: oc
    .route({
      method: 'GET',
      path: '/ips',
      tags: ['IP Addresses'],
      summary: 'Retrieve all IP addresses',
      description:
        '**This endpoint allows you to retrieve a list of all assigned and unassigned IPs.**\n\nResponse includes warm up status, pools, assigned subusers, and reverse DNS info. The start_date field corresponds to when warmup started for that IP.\n\nA single IP address or a range of IP addresses may be dedicated to an account in order to send email for multiple domains. The reputation of this IP is based on the aggregate performance of all the senders who use it.',
    })
    .input(
      z.object({
        ip: z.string().exactOptional(),
        exclude_whitelabels: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        subuser: z.string().exactOptional(),
        sort_by_direction: z.enum(['desc', 'asc']).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          assigned_at: z
            .int()
            .nullable()
            .meta({ description: 'The date that the IP address was assigned to the user.' }),
          ip: z.string().meta({ description: 'An IP address.' }),
          pools: z
            .array(z.string())
            .meta({ description: 'The IP pools that this IP has been added to.' }),
          rdns: z
            .string()
            .meta({ description: 'The reverse DNS record for this IP address.' })
            .exactOptional(),
          start_date: z
            .number()
            .nullable()
            .meta({ description: 'The date that the IP address was entered into warmup.' }),
          subusers: z
            .array(z.string())
            .meta({ description: 'The subusers that are able to send email from this IP.' }),
          warmup: z
            .boolean()
            .meta({ description: 'Indicates if this IP address is currently warming up.' }),
          whitelabeled: z
            .boolean()
            .meta({
              description: 'Indicates if this IP address is associated with a reverse DNS record.',
            }),
        }),
      ),
    ),
  postIps: oc
    .route({
      method: 'POST',
      path: '/ips',
      tags: ['IP Addresses'],
      summary: 'Add IPs',
      description: '**This endpoint is for adding a(n) IP Address(es) to your account.**',
      successStatus: 201,
    })
    .input(
      z
        .object({
          count: z.int().meta({ description: 'The amount of IPs to add to the account.' }),
          subusers: z
            .array(z.string())
            .meta({ description: 'Array of usernames to be assigned a send IP.' })
            .exactOptional(),
          warmup: z
            .boolean()
            .default(false)
            .meta({ description: 'Whether or not to warmup the IPs being added.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              count: 90323478,
              subusers: ['subuser1', 'subuser2'],
              user_can_send: true,
              warmup: true,
            },
          ],
        }),
    )
    .output(
      z.object({
        ips: z
          .array(
            z.object({
              ip: z.string().meta({ description: 'IP added to account.' }),
              subusers: z
                .array(z.string())
                .meta({ description: 'Array of usernames assigned a send IP.' }),
            }),
          )
          .meta({ description: 'List of IP objects.' }),
        remaining_ips: z
          .int()
          .meta({ description: 'The number of IPs that can still be added to the user.' }),
        warmup: z.boolean().meta({ description: 'Whether or not the IPs are being warmed up.' }),
      }),
    ),
  getIpsAssigned: oc
    .route({
      method: 'GET',
      path: '/ips/assigned',
      tags: ['IP Addresses'],
      summary: 'Retrieve all assigned IPs',
      description:
        '**This endpoint allows you to retrieve only assigned IP addresses.**\n\nA single IP address or a range of IP addresses may be dedicated to an account in order to send email for multiple domains. The reputation of this IP is based on the aggregate performance of all the senders who use it.',
    })
    .output(
      z.array(
        z.object({
          ip: z.string().meta({ description: 'The IP address.' }),
          pools: z
            .array(z.string())
            .meta({ description: 'The IP pools that this IP address has been added to.' }),
          start_date: z
            .int()
            .meta({ description: 'The start date that this IP address was entered into warmup.' }),
          warmup: z
            .boolean()
            .meta({ description: 'Indicates if this IP address is currently warming up.' }),
        }),
      ),
    ),
  getIpsPools: oc
    .route({
      method: 'GET',
      path: '/ips/pools',
      tags: ['IP Pools'],
      summary: 'Retrieve all IP pools',
      description: '**This endpoint allows you to get all of your IP pools.**',
    })
    .output(z.array(IpPoolResponseSchema)),
  postIpsPools: oc
    .route({
      method: 'POST',
      path: '/ips/pools',
      tags: ['IP Pools'],
      summary: 'Create an IP pool',
      description:
        '**This endpoint allows you to create an IP pool.**\n\nBefore you can create an IP pool, you need to activate the IP in your SendGrid account: \n\n1. Log into your SendGrid account.  \n1. Navigate to **Settings** and then select **IP Addresses**.  \n1. Find the IP address you want to activate and then click **Edit**.  \n1. Check **Allow my account to send mail using this IP address**.\n1. Click **Save**.',
    })
    .input(
      z
        .object({ name: z.string().max(64).meta({ description: 'The name of your new IP pool.' }) })
        .meta({ examples: [{ name: 'marketing' }] }),
    )
    .output(IpPoolResponseSchema),
  getIpsPoolsPoolName: oc
    .route({
      method: 'GET',
      path: '/ips/pools/{pool_name}',
      tags: ['IP Pools'],
      summary: 'Retrieve all the IPs in a specified pool',
      description:
        '**This endpoint allows you to get all of the IP addresses that are in a specific IP pool.**',
    })
    .input(z.object({ pool_name: z.string() }))
    .output(
      z.object({
        ips: z
          .array(z.string())
          .meta({ description: 'The IP addresses that belong to this pool.' })
          .exactOptional(),
        pool_name: z
          .string()
          .max(64)
          .meta({ description: 'The name of the IP pool.' })
          .exactOptional(),
      }),
    ),
  putIpsPoolsPoolName: oc
    .route({
      method: 'PUT',
      path: '/ips/pools/{pool_name}',
      tags: ['IP Pools'],
      summary: 'Rename an IP pool',
      description: '**This endpoint allows you to update the name of an IP pool.**',
    })
    .input(
      z.object({
        pool_name: z.string(),
        name: z
          .string()
          .max(64)
          .meta({ description: 'The new name for your IP pool.' })
          .exactOptional(),
      }),
    )
    .output(IpPoolResponseSchema),
  deleteIpsPoolsPoolName: oc
    .route({
      method: 'DELETE',
      path: '/ips/pools/{pool_name}',
      tags: ['IP Pools'],
      summary: 'Delete an IP pool',
      description: '**This endpoint allows you to delete an IP pool.**',
      successStatus: 204,
    })
    .input(z.object({ pool_name: z.string() }))
    .output(z.object({})),
  postIpsPoolsPoolNameIps: oc
    .route({
      method: 'POST',
      path: '/ips/pools/{pool_name}/ips',
      tags: ['IP Pools'],
      summary: 'Add an IP address to a pool',
      description:
        '**This endpoint allows you to add an IP address to an IP pool.**\n\nYou can add the same IP address to multiple pools. It may take up to 60 seconds for your IP address to be added to a pool after your request is made.\n\nBefore you can add an IP to a pool, you need to activate it in your SendGrid account:\n\n1. Log into your SendGrid account.  \n1. Navigate to **Settings** and then select **IP Addresses**.  \n1. Find the IP address you want to activate and then click **Edit**.  \n1. Check **Allow my account to send mail using this IP address**.\n1. Click **Save**.\n\nYou can retrieve all of your available IP addresses from the "Retrieve all IP addresses" endpoint.',
      successStatus: 201,
    })
    .input(
      z.object({
        pool_name: z.string(),
        ip: z
          .string()
          .meta({ description: 'The IP address that you want to add to the named pool.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ip: z.string().meta({ description: 'The IP address.' }),
        pools: z
          .array(z.string())
          .meta({ description: 'The IP pools that this IP address has been added to.' }),
        start_date: z
          .int()
          .meta({
            description:
              'A Unix timestamp indicating when the warmup process began for the added IP address.',
          }),
        warmup: z.boolean().meta({ description: 'Indicates if the IP address is in warmup.' }),
      }),
    ),
  deleteIpsPoolsPoolNameIpsIp: oc
    .route({
      method: 'DELETE',
      path: '/ips/pools/{pool_name}/ips/{ip}',
      tags: ['IP Pools'],
      summary: 'Remove an IP address from a pool',
      description: '**This endpoint allows you to remove an IP address from an IP pool.**',
      successStatus: 204,
    })
    .input(z.object({ pool_name: z.string(), ip: z.string() }))
    .output(z.object({})),
  getIpsRemaining: oc
    .route({
      method: 'GET',
      path: '/ips/remaining',
      tags: ['IP Addresses'],
      summary: 'Get remaining IPs count',
      description:
        '**This endpoint gets amount of IP Addresses that can still be created during a given period and the price of those IPs.**',
    })
    .output(
      z.object({
        results: z.array(
          z.object({
            period: z
              .string()
              .meta({ description: 'The length of time until user can add more IPs.' }),
            price_per_ip: z.number().meta({ description: 'The current cost to add an IP.' }),
            remaining: z
              .int()
              .meta({ description: 'The number of IPs that can still be added to the user.' }),
          }),
        ),
      }),
    ),
  getIpsWarmup: oc
    .route({
      method: 'GET',
      path: '/ips/warmup',
      tags: ['IP Warmup'],
      summary: 'Retrieve all IPs currently in warmup',
      description:
        '**This endpoint allows you to retrieve all of your IP addresses that are currently warming up.**',
    })
    .output(IpWarmupResponseSchema),
  postIpsWarmup: oc
    .route({
      method: 'POST',
      path: '/ips/warmup',
      tags: ['IP Warmup'],
      summary: 'Start warming up an IP address',
      description: '**This endpoint allows you to put an IP address into warmup mode.**',
    })
    .input(
      z
        .object({
          ip: z
            .string()
            .meta({ description: 'The IP address that you want to begin warming up.' })
            .exactOptional(),
        })
        .meta({ examples: [{ ip: '0.0.0.0' }] }),
    )
    .output(IpWarmupResponseSchema),
  getIpsWarmupIpAddress: oc
    .route({
      method: 'GET',
      path: '/ips/warmup/{ip_address}',
      tags: ['IP Warmup'],
      summary: 'Retrieve the warmup status for a specific IP address',
      description:
        '**This endpoint allows you to retrieve the warmup status for a specific IP address.**\n\nYou can retrieve all of your warming IPs using the "Retrieve all IPs currently in warmup" endpoint.',
    })
    .input(z.object({ ip_address: z.string() }))
    .output(IpWarmupResponseSchema),
  deleteIpsWarmupIpAddress: oc
    .route({
      method: 'DELETE',
      path: '/ips/warmup/{ip_address}',
      tags: ['IP Warmup'],
      summary: 'Stop warming up an IP address',
      description:
        '**This endpoint allows you to remove an IP address from warmup mode.**\n\nYour request will return a 204 status code if the specified IP was successfully removed from warmup mode. To retrieve details of the IP’s warmup status *before* removing it from warmup mode, call the  "Retrieve the warmpup status for a specific IP address" endpoint.',
      successStatus: 204,
    })
    .input(z.object({ ip_address: z.string() }))
    .output(z.object({})),
  getIpsIpAddress: oc
    .route({
      method: 'GET',
      path: '/ips/{ip_address}',
      tags: ['IP Addresses'],
      summary: 'Retrieve all IP pools an IP address belongs to',
      description:
        '**This endpoint allows you to see which IP pools a particular IP address has been added to.**\n\nThe same IP address can be added to multiple IP pools.\n\nA single IP address or a range of IP addresses may be dedicated to an account in order to send email for multiple domains. The reputation of this IP is based on the aggregate performance of all the senders who use it.',
    })
    .input(z.object({ ip_address: z.string() }))
    .output(
      z.object({
        ip: z.string().meta({ description: 'The IP address.' }),
        pools: z
          .array(z.string())
          .meta({ description: 'The list of IP pools that this IP address belongs to.' }),
        rdns: z.string().meta({ description: 'The reverse DNS record for this IP address.' }),
        start_date: z
          .int()
          .nullable()
          .meta({ description: 'The date that the IP address was entered into warmup.' }),
        subusers: z
          .array(z.string())
          .meta({ description: 'The subusers that can send email using this IP address.' }),
        warmup: z
          .boolean()
          .meta({ description: 'Indicates if this IP address is currently warming up.' }),
        whitelabeled: z
          .boolean()
          .meta({
            description: 'Indicates if this IP address is associated with a reverse DNS record.',
          }),
      }),
    ),
  postMailBatch: oc
    .route({
      method: 'POST',
      path: '/mail/batch',
      tags: ['Cancel Scheduled Sends'],
      summary: 'Create a batch ID',
      description:
        '**This endpoint allows you to generate a new batch ID.**\n\nOnce a `batch_id` is created, you can associate it with a scheduled send using the `/mail/send` endpoint. Passing the `batch_id` as a field in the `/mail/send` request body will assign the ID to the send you are creating.\n\nOnce an ID is associated with a scheduled send, the send can be accessed and its send status can be modified using the `batch_id`.',
      successStatus: 201,
    })
    .output(MailBatchIdSchema),
  getMailBatchBatchId: oc
    .route({
      method: 'GET',
      path: '/mail/batch/{batch_id}',
      tags: ['Cancel Scheduled Sends'],
      summary: 'Validate batch ID',
      description:
        '**This endpoint allows you to validate a batch ID.**\n\nWhen you pass a valid `batch_id` to this endpoint, it will return a `200` status code and the batch ID itself.\n\nIf you pass an invalid `batch_id` to the endpoint, you will receive a `400` level status code and an error message.\n\nA `batch_id` does not need to be assigned to a scheduled send to be considered valid. A successful response means only that the `batch_id` has been created, but it does not indicate that it has been associated with a send.',
    })
    .input(z.object({ batch_id: z.string() }))
    .output(MailBatchIdSchema),
  postMailSend: oc
    .route({
      method: 'POST',
      path: '/mail/send',
      tags: ['Mail Send'],
      summary: 'v3 Mail Send',
      description:
        'The Mail Send endpoint allows you to send email over SendGrid’s v3 Web API, the most recent version of our API. If you are looking for documentation about the v2 Mail Send endpoint, see our [v2 API Reference](https://sendgrid.com/docs/API_Reference/Web_API/mail.html).\n\n## Helper Libraries\n\nTwilio SendGrid provides libraries to help you quickly and easily integrate with the v3 Web API in 7 different languages:\n\n* [C#](https://github.com/sendgrid/sendgrid-csharp) \n* [Go](https://github.com/sendgrid/sendgrid-go)\n* [Java](https://github.com/sendgrid/sendgrid-java)\n* [Node JS](https://github.com/sendgrid/sendgrid-nodejs)\n* [PHP](https://github.com/sendgrid/sendgrid-php)\n* [Python](https://github.com/sendgrid/sendgrid-python)\n* [Ruby](https://github.com/sendgrid/sendgrid-ruby)\n\n## Dynamic Transactional Templates and Handlebars\n\nIn order to send a dynamic template, specify the template ID with the `template_id` parameter. \n\nTo specify handlebar substitutions, define your substitutions in the request JSON with this syntax:\n\n```\n"dynamic_template_data": {\n      "guest": "Jane Doe",\n      "partysize": "4",\n      "english": true,\n      "date": "April 1st, 2021"\n    }\n```\n\nFor more information about Dynamic Transactional Templates and Handlebars, see our documentation and reference pages.\n\n* [How to send an email with Dynamic Transactional Templates\n](https://sendgrid.com/docs/ui/sending-email/how-to-send-an-email-with-dynamic-transactional-templates/)\n* [Using Handlebars](https://sendgrid.com/docs/for-developers/sending-email/using-handlebars/) \n\n## Mail Body Compression\n\nMail body compression is available to some high volume accounts. Talk to your CSM if you are interested in this functionality. Mail body compression works by setting up a JSON payload as defined on this page, then compressing it with gzip (the gzip file can be no more than 30mb).\n\nTo use mail body compression:\n\n1. Add a `Content-Encoding` header, with a value of `gzip`.  \n   a. `Content-Encoding: gzip` \n2. Send the gzip as a data-binary.  \n   a. `--data-binary \'@data.json.gz\'\n`\n\n## Multiple Reply-To Emails\n\nUsing `reply_to_list` allows senders to include more than one recipient email address to receive reply and/or bounce messages from the recipient of the email.\n\n### Usage Considerations\n\n* `reply_to` is mutually exclusive with `reply_to_list`. If both are used, then the API call will be rejected. \n* The `reply_to_list` object, when used, must at least have an email parameter and may also contain a name parameter.\n* Each email address in the `reply_to_list` should be unique.\n* There is a limit of 1000 `reply_to_list` emails per mail/send request.\n* In SMTP calls, we will omit any invalid emails.\n\n### Possible 400 Error Messages\n\n* `reply_to` is mutually exclusive with `reply_to_list`.\n* The `reply_to_list` object, when used, must at least have an email parameter and may also contain a name parameter.\n* Each email address in the `reply_to_list` should be unique.\n* There is a limit of X `reply_to` emails per mail/send request.\n* The `reply_to_list` email does not contain a valid address.\n* The `reply_to_list` email exceeds the maximum total length of X characters.\n* The `reply_to_list` email parameter is required.',
      successStatus: 202,
    })
    .input(
      z
        .object({
          asm: z
            .object({
              group_id: z
                .int()
                .meta({ description: 'The unsubscribe group to associate with this email.' }),
              groups_to_display: z
                .array(z.int())
                .max(25)
                .meta({
                  description:
                    'An array containing the unsubscribe groups that you would like to be displayed on the unsubscribe preferences page.',
                })
                .exactOptional(),
            })
            .meta({ description: 'An object allowing you to specify how to handle unsubscribes.' })
            .exactOptional(),
          attachments: z
            .array(
              z.object({
                content: z
                  .string()
                  .min(1)
                  .meta({ description: 'The Base64 encoded content of the attachment.' }),
                content_id: z
                  .string()
                  .meta({
                    description:
                      "The attachment's content ID. This is used when the disposition is set to `“inline”` and the attachment is an image, allowing the file to be displayed within the body of your email.",
                  })
                  .exactOptional(),
                disposition: z
                  .enum(['inline', 'attachment'])
                  .default('attachment')
                  .meta({
                    description:
                      "The attachment's content-disposition, specifying how you would like the attachment to be displayed. For example, `“inline”` results in the attached file are displayed automatically within the message while `“attachment”` results in the attached file require some action to be taken before it is displayed, such as opening or downloading the file.",
                  })
                  .exactOptional(),
                filename: z.string().meta({ description: "The attachment's filename." }),
                type: z
                  .string()
                  .min(1)
                  .meta({
                    description:
                      'The MIME type of the content you are attaching (e.g., `“text/plain”` or `“text/html”`).',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'An array of objects where you can specify any attachments you want to include.',
            })
            .exactOptional(),
          batch_id: z
            .string()
            .meta({
              description:
                'An ID representing a batch of emails to be sent at the same time. Including a `batch_id` in your request allows you include this email in that batch. It also enables you to cancel or pause the delivery of that batch. For more information, see the [Cancel Scheduled Sends API](https://sendgrid.com/docs/api-reference/).',
            })
            .exactOptional(),
          categories: z
            .array(z.string().max(255))
            .max(10)
            .refine((val) => new Set(val).size === val.length)
            .meta({
              description:
                'An array of category names for this message. Each category name may not exceed 255 characters. ',
            })
            .exactOptional(),
          content: z
            .array(
              z.object({
                type: z
                  .string()
                  .min(1)
                  .meta({
                    description:
                      'The MIME type of the content you are including in your email (e.g., `“text/plain”` or `“text/html”`).',
                  }),
                value: z
                  .string()
                  .min(1)
                  .meta({
                    description:
                      'The actual content of the specified MIME type that you are including in your email.',
                  }),
              }),
            )
            .meta({
              description:
                'An array where you can specify the content of your email. You can include multiple [MIME types](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of content, but you must specify at least one MIME type. To include more than one MIME type, add another object to the array containing the `type` and `value` parameters.',
            }),
          custom_args: z
            .string()
            .meta({
              description:
                'Values that are specific to the entire send that will be carried along with the email and its activity data.  Key/value pairs must be strings. Substitutions will not be made on custom arguments, so any string that is entered into this parameter will be assumed to be the custom argument that you would like to be used. This parameter is overridden by `custom_args` set at the personalizations level. Total `custom_args` size may not exceed 10,000 bytes.',
            })
            .exactOptional(),
          from: FromEmailObjectSchema,
          headers: z
            .object({})
            .meta({
              description:
                'An object containing key/value pairs of header names and the value to substitute for them. The key/value pairs must be strings. You must ensure these are properly encoded if they contain unicode characters. These headers cannot be one of the reserved headers.',
            })
            .exactOptional(),
          ip_pool_name: z
            .string()
            .min(2)
            .max(64)
            .meta({ description: 'The IP Pool that you would like to send this email from.' })
            .exactOptional(),
          mail_settings: z
            .object({
              bypass_bounce_management: z
                .object({
                  enable: z
                    .boolean()
                    .meta({ description: 'Indicates if this setting is enabled.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Allows you to bypass the bounce list to ensure that the email is delivered to recipients. Spam report and unsubscribe lists will still be checked; addresses on these other lists will not receive the message. This filter cannot be combined with the `bypass_list_management` filter. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
                })
                .exactOptional(),
              bypass_list_management: z
                .object({
                  enable: z
                    .boolean()
                    .meta({ description: 'Indicates if this setting is enabled.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Allows you to bypass all unsubscribe groups and suppressions to ensure that the email is delivered to every single recipient. This should only be used in emergencies when it is absolutely necessary that every recipient receives your email. This filter cannot be combined with any other bypass filters. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
                })
                .exactOptional(),
              bypass_spam_management: z
                .object({
                  enable: z
                    .boolean()
                    .meta({ description: 'Indicates if this setting is enabled.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Allows you to bypass the spam report list to ensure that the email is delivered to recipients. Bounce and unsubscribe lists will still be checked; addresses on these other lists will not receive the message. This filter cannot be combined with the `bypass_list_management` filter. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
                })
                .exactOptional(),
              bypass_unsubscribe_management: z
                .object({
                  enable: z
                    .boolean()
                    .meta({ description: 'Indicates if this setting is enabled.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Allows you to bypass the global unsubscribe list to ensure that the email is delivered to recipients. Bounce and spam report lists will still be checked; addresses on these other lists will not receive the message. This filter applies only to global unsubscribes and will not bypass group unsubscribes. This filter cannot be combined with the `bypass_list_management` filter. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
                })
                .exactOptional(),
              footer: z
                .object({
                  enable: z
                    .boolean()
                    .meta({ description: 'Indicates if this setting is enabled.' })
                    .exactOptional(),
                  html: z
                    .string()
                    .meta({ description: 'The HTML content of your footer.' })
                    .exactOptional(),
                  text: z
                    .string()
                    .meta({ description: 'The plain text content of your footer.' })
                    .exactOptional(),
                })
                .meta({
                  description: 'The default footer that you would like included on every email.',
                })
                .exactOptional(),
              sandbox_mode: z
                .object({
                  enable: z
                    .boolean()
                    .meta({ description: 'Indicates if this setting is enabled.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Sandbox Mode allows you to send a test email to ensure that your request body is valid and formatted correctly.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'A collection of different mail settings that you can use to specify how you would like this email to be handled.',
            })
            .exactOptional(),
          personalizations: z
            .array(
              z.object({
                bcc: z
                  .array(CcBccEmailObjectSchema)
                  .max(1000)
                  .meta({
                    description:
                      "An array of recipients who will receive a blind carbon copy of your email. Each object in this array must contain the recipient's email address. Each object in the array may optionally contain the recipient's name.",
                  })
                  .exactOptional(),
                cc: z
                  .array(CcBccEmailObjectSchema)
                  .max(1000)
                  .meta({
                    description:
                      "An array of recipients who will receive a copy of your email. Each object in this array must contain the recipient's email address. Each object in the array may optionally contain the recipient's name.",
                  })
                  .exactOptional(),
                custom_args: z
                  .object({})
                  .meta({
                    description:
                      'Values that are specific to this personalization that will be carried along with the email and its activity data. Substitutions will not be made on custom arguments, so any string that is entered into this parameter will be assumed to be the custom argument that you would like to be used. This field may not exceed 10,000 bytes.',
                  })
                  .exactOptional(),
                dynamic_template_data: z
                  .object({})
                  .meta({
                    description:
                      'Dynamic template data is available using Handlebars syntax in Dynamic Transactional Templates. This field should be used in combination with a Dynamic Transactional Template, which can be identified by a `template_id` starting with `d-`. This field is a collection of key/value pairs following the pattern "variable_name":"value to insert".',
                  })
                  .exactOptional(),
                from: FromEmailObjectSchema.exactOptional(),
                headers: z
                  .object({})
                  .meta({
                    description:
                      'A collection of JSON key/value pairs allowing you to specify handling instructions for your email. You may not overwrite the following headers: `x-sg-id`, `x-sg-eid`, `received`, `dkim-signature`, `Content-Type`, `Content-Transfer-Encoding`, `To`, `From`, `Subject`, `Reply-To`, `CC`, `BCC`',
                  })
                  .exactOptional(),
                send_at: z
                  .int()
                  .meta({
                    description:
                      'A unix timestamp allowing you to specify when your email should be delivered. Scheduling delivery more than 72 hours in advance is forbidden.',
                  })
                  .exactOptional(),
                subject: z
                  .string()
                  .min(1)
                  .meta({
                    description:
                      'The subject of your email. See character length requirements according to [RFC 2822](http://stackoverflow.com/questions/1592291/what-is-the-email-subject-length-limit#answer-1592310).',
                  })
                  .exactOptional(),
                substitutions: z
                  .object({})
                  .meta({
                    description:
                      'Substitutions allow you to insert data without using Dynamic Transactional Templates. This field should **not** be used in combination with a Dynamic Transactional Template, which can be identified by a `template_id` starting with `d-`. This field is a collection of key/value pairs following the pattern "substitution_tag":"value to substitute". The key/value pairs must be strings. These substitutions will apply to the text and html content of the body of your email, in addition to the `subject` and `reply-to` parameters. The total collective size of your substitutions may not exceed 10,000 bytes per personalization object.',
                  })
                  .exactOptional(),
                to: ToEmailArraySchema,
              }),
            )
            .max(1000)
            .meta({
              description:
                'An array of messages and their metadata. Each object within personalizations can be thought of as an envelope - it defines who should receive an individual message and how that message should be handled. See our [Personalizations documentation](https://sendgrid.com/docs/for-developers/sending-email/personalizations/) for examples.',
            }),
          reply_to: ReplyToEmailObjectSchema.exactOptional(),
          reply_to_list: z
            .array(
              z.object({
                email: z
                  .email()
                  .meta({
                    description: 'The email address where any replies or bounces will be returned.',
                  }),
                name: z
                  .string()
                  .meta({
                    description:
                      'A name or title associated with the `reply_to_list` email address.',
                  })
                  .exactOptional(),
              }),
            )
            .max(1000)
            .refine((val) => new Set(val).size === val.length)
            .meta({
              description:
                "An array of recipients who will receive replies and/or bounces. Each object in this array must contain the recipient's email address. Each object in the array may optionally contain the recipient's name. You can either choose to use “reply_to” field or “reply_to_list” but not both.",
            })
            .exactOptional(),
          send_at: z
            .int()
            .meta({
              description:
                "A unix timestamp allowing you to specify when you want your email to be delivered. This may be overridden by the `send_at` parameter set at the personalizations level. Delivery cannot be scheduled more than 72 hours in advance. If you have the flexibility, it's better to schedule mail for off-peak times. Most emails are scheduled and sent at the top of the hour or half hour. Scheduling email to avoid peak times — for example, scheduling at 10:53 — can result in lower deferral rates due to the reduced traffic during off-peak times.",
            })
            .exactOptional(),
          subject: z
            .string()
            .min(1)
            .meta({
              description:
                "The global or 'message level' subject of your email. This may be overridden by subject lines set in personalizations.",
            }),
          template_id: z
            .string()
            .meta({
              description:
                'An email template ID. A template that contains a subject and content — either text or html — will override any subject and content values specified at the personalizations or message level.',
            })
            .exactOptional(),
          tracking_settings: z
            .object({
              click_tracking: z
                .object({
                  enable: z
                    .boolean()
                    .meta({ description: 'Indicates if this setting is enabled.' })
                    .exactOptional(),
                  enable_text: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates if this setting should be included in the `text/plain` portion of your email.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Allows you to track if a recipient clicked a link in your email.',
                })
                .exactOptional(),
              ganalytics: z
                .object({
                  enable: z
                    .boolean()
                    .meta({ description: 'Indicates if this setting is enabled.' })
                    .exactOptional(),
                  utm_campaign: z
                    .string()
                    .meta({ description: 'The name of the campaign.' })
                    .exactOptional(),
                  utm_content: z
                    .string()
                    .meta({
                      description: 'Used to differentiate your campaign from advertisements.',
                    })
                    .exactOptional(),
                  utm_medium: z
                    .string()
                    .meta({ description: 'Name of the marketing medium. (e.g. Email)' })
                    .exactOptional(),
                  utm_source: z
                    .string()
                    .meta({
                      description:
                        'Name of the referrer source. (e.g. Google, SomeDomain.com, or Marketing Email)',
                    })
                    .exactOptional(),
                  utm_term: z
                    .string()
                    .meta({ description: 'Used to identify any paid keywords.' })
                    .exactOptional(),
                })
                .meta({
                  description: 'Allows you to enable tracking provided by Google Analytics.',
                })
                .exactOptional(),
              open_tracking: z
                .object({
                  enable: z
                    .boolean()
                    .meta({ description: 'Indicates if this setting is enabled.' })
                    .exactOptional(),
                  substitution_tag: z
                    .string()
                    .meta({
                      description:
                        'Allows you to specify a substitution tag that you can insert in the body of your email at a location that you desire. This tag will be replaced by the open tracking pixel.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Allows you to track if the email was opened by including a single pixel image in the body of the content. When the pixel is loaded, Twilio SendGrid can log that the email was opened.',
                })
                .exactOptional(),
              subscription_tracking: z
                .object({
                  enable: z
                    .boolean()
                    .meta({ description: 'Indicates if this setting is enabled.' })
                    .exactOptional(),
                  html: z
                    .string()
                    .meta({
                      description:
                        'HTML to be appended to the email with the subscription tracking link. You may control where the link is by using the tag <% %>',
                    })
                    .exactOptional(),
                  substitution_tag: z
                    .string()
                    .meta({
                      description:
                        'A tag that will be replaced with the unsubscribe URL. for example: `[unsubscribe_url]`. If this parameter is used, it will override both the `text` and `html` parameters. The URL of the link will be placed at the substitution tag’s location with no additional formatting.',
                    })
                    .exactOptional(),
                  text: z
                    .string()
                    .meta({
                      description:
                        'Text to be appended to the email with the subscription tracking link. You may control where the link is by using the tag <% %>',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Allows you to insert a subscription management link at the bottom of the text and HTML bodies of your email. If you would like to specify the location of the link within your email, you may use the `substitution_tag`.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Settings to determine how you would like to track the metrics of how your recipients interact with your email.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              asm: { group_id: 12345, groups_to_display: [12345] },
              attachments: [
                {
                  content:
                    'PCFET0NUWVBFIGh0bWw+CjxodG1sIGxhbmc9ImVuIj4KCiAgICA8aGVhZD4KICAgICAgICA8bWV0YSBjaGFyc2V0PSJVVEYtOCI+CiAgICAgICAgPG1ldGEgaHR0cC1lcXVpdj0iWC1VQS1Db21wYXRpYmxlIiBjb250ZW50PSJJRT1lZGdlIj4KICAgICAgICA8bWV0YSBuYW1lPSJ2aWV3cG9ydCIgY29udGVudD0id2lkdGg9ZGV2aWNlLXdpZHRoLCBpbml0aWFsLXNjYWxlPTEuMCI+CiAgICAgICAgPHRpdGxlPkRvY3VtZW50PC90aXRsZT4KICAgIDwvaGVhZD4KCiAgICA8Ym9keT4KCiAgICA8L2JvZHk+Cgo8L2h0bWw+Cg==',
                  disposition: 'attachment',
                  filename: 'index.html',
                  type: 'text/html',
                },
              ],
              batch_id: 'AsdFgHjklQweRTYuIopzXcVBNm0aSDfGHjklmZcVbNMqWert1znmOP2asDFjkl',
              categories: ['cake', 'pie', 'baking'],
              content: [
                {
                  type: 'text/html',
                  value:
                    '<p>Hello from Twilio SendGrid!</p><p>Sending with the email service trusted by developers and marketers for <strong>time-savings</strong>, <strong>scalability</strong>, and <strong>delivery expertise</strong>.</p><p>%open-track%</p>',
                },
              ],
              from: { email: 'orders@example.com', name: 'Example Order Confirmation' },
              ip_pool_name: 'transactional email',
              mail_settings: {
                bypass_list_management: { enable: false },
                footer: { enable: false },
                sandbox_mode: { enable: false },
              },
              personalizations: [
                {
                  bcc: [{ email: 'james_doe@example.com', name: 'Jim Doe' }],
                  cc: [{ email: 'jane_doe@example.com', name: 'Jane Doe' }],
                  to: [
                    { email: 'john_doe@example.com', name: 'John Doe' },
                    { email: 'julia_doe@example.com', name: 'Julia Doe' },
                  ],
                },
                {
                  bcc: [{ email: 'jordan_doe@example.com', name: 'Jordan Doe' }],
                  from: { email: 'sales@example.com', name: 'Example Sales Team' },
                  to: [{ email: 'janice_doe@example.com', name: 'Janice Doe' }],
                },
              ],
              reply_to: {
                email: 'customer_service@example.com',
                name: 'Example Customer Service Team',
              },
              send_at: 1617260400,
              subject: 'Your Example Order Confirmation',
              tracking_settings: {
                click_tracking: { enable: true, enable_text: false },
                open_tracking: { enable: true, substitution_tag: '%open-track%' },
                subscription_tracking: { enable: false },
              },
            },
          ],
        }),
    ),
  getMailSettings: oc
    .route({
      method: 'GET',
      path: '/mail_settings',
      tags: ['Settings - Mail'],
      summary: 'Retrieve all mail settings',
      description:
        '**This endpoint allows you to retrieve a list of all mail settings.**\n\nEach setting will be returned with an `enabled` status set to `true` or `false` and a short description that explains what the setting does.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .array(
            z.object({
              description: z.string().meta({ description: 'A description of the mail setting.' }),
              enabled: z
                .boolean()
                .meta({ description: 'Indicates if this mail setting is currently enabled.' }),
              name: z.string().meta({ description: 'The name of the mail setting.' }),
              title: z.string().meta({ description: 'The title of the mail setting.' }),
            }),
          )
          .meta({ description: 'The list of all mail settings.' }),
      }),
    ),
  getMailSettingsAddressWhitelist: oc
    .route({
      method: 'GET',
      path: '/mail_settings/address_whitelist',
      tags: ['Settings - Mail'],
      summary: 'Retrieve address whitelist mail settings',
      description:
        '**This endpoint allows you to retrieve your current email address whitelist settings.**\n\nThe Address Whitelist setting allows you to specify email addresses or domains for which mail should never be suppressed.\n\nFor example, if you own the domain `example.com`, and one or more of your recipients use `email@example.com` addresses, placing `example.com` in the address whitelist setting instructs Twilio SendGrid to ignore all bounces, blocks, and unsubscribes logged for that domain. In other words, all bounces, blocks, and unsubscribes will still be sent to `example.com` as if they were sent under normal sending conditions.',
    })
    .output(MailSettingsAddressWhitelabelSchema),
  patchMailSettingsAddressWhitelist: oc
    .route({
      method: 'PATCH',
      path: '/mail_settings/address_whitelist',
      tags: ['Settings - Mail'],
      summary: 'Update address whitelist mail settings',
      description:
        "**This endpoint allows you to update your current email address whitelist settings.**\n\nYou can select whether or not this setting should be enabled by assigning the `enabled` field a `true` or `false` value.\n\nPassing only the `enabled` field to this endpoint will not alter your current `list` of whitelist entries. However, any modifications to your `list` of entries will overwrite the entire list. For this reason, you must included all existing entries you wish to retain in your `list` in addition to any new entries you intend to add. To remove one or more `list` entries, pass a `list` with only the entries you wish to retain.\n\nYou should not add generic domains such as `gmail.com` or `yahoo.com`  in your `list` because your emails will not honor recipients' unsubscribes. This may cause a legal violation of [CAN-SPAM](https://sendgrid.com/docs/glossary/can-spam/) and could damage your sending reputation.\n\nThe Address Whitelist setting allows you to specify email addresses or domains for which mail should never be suppressed.\n\nFor example, if you own the domain `example.com`, and one or more of your recipients use `email@example.com` addresses, placing `example.com` in the address whitelist setting instructs Twilio SendGrid to ignore all bounces, blocks, and unsubscribes logged for that domain. In other words, all bounces, blocks, and unsubscribes will still be sent to `example.com` as if they were sent under normal sending conditions.",
    })
    .input(
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Indicates if your email address whitelist is enabled.' })
            .exactOptional(),
          list: z
            .array(z.string())
            .meta({
              description:
                'Either a single email address that you want whitelisted or a domain, for which all email addresses belonging to this domain will be whitelisted.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ enabled: true, list: ['email1@example.com', 'example.com'] }] }),
    )
    .output(MailSettingsAddressWhitelabelSchema),
  getMailSettingsBouncePurge: oc
    .route({
      method: 'GET',
      path: '/mail_settings/bounce_purge',
      tags: ['Settings - Mail'],
      summary: 'Retrieve bounce purge mail settings',
      description:
        "**This endpoint allows you to retrieve your current bounce and purge settings.**\n\nThe Bounce Perge setting allows you to set a schedule that Twilio SendGrid will use to automatically delete contacts from your soft and hard bounce suppression lists.\n\nA hard bounce occurs when an email message has been returned to the sender because the recipient's address is invalid. A hard bounce might occur because the domain name doesn't exist or because the recipient is unknown.\n\nA soft bounce occurs when an email message reaches the recipient's mail server but is bounced back undelivered before it actually reaches the recipient. A soft bounce might occur because the recipient's inbox is full.\n\nYou can also manage this setting in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings). You can manage your bounces manually using the [Bounces API](https://sendgrid.api-docs.io/v3.0/bounces-api) or the [Bounces menu in the Twilio SendGrid App](https://app.sendgrid.com/suppressions/bounces).",
    })
    .output(MailSettingsBouncePurgeSchema),
  patchMailSettingsBouncePurge: oc
    .route({
      method: 'PATCH',
      path: '/mail_settings/bounce_purge',
      tags: ['Settings - Mail'],
      summary: 'Update bounce purge mail settings',
      description:
        "**This endpoint allows you to update your current bounce and purge settings.**\n\nThe Bounce Perge setting allows you to set a schedule that Twilio SendGrid will use to automatically delete contacts from your soft and hard bounce suppression lists. The schedule is set in full days by assigning the number of days, an integer, to the `soft_bounces` and/or `hard_bounces` fields.\n\nA hard bounce occurs when an email message has been returned to the sender because the recipient's address is invalid. A hard bounce might occur because the domain name doesn't exist or because the recipient is unknown.\n\nA soft bounce occurs when an email message reaches the recipient's mail server but is bounced back undelivered before it actually reaches the recipient. A soft bounce might occur because the recipient's inbox is full.\n\nYou can also manage this setting in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings). You can manage your bounces manually using the [Bounces API](https://sendgrid.api-docs.io/v3.0/bounces-api) or the [Bounces menu in the Twilio SendGrid App](https://app.sendgrid.com/suppressions/bounces).",
    })
    .input(MailSettingsBouncePurgeSchema)
    .output(MailSettingsBouncePurgeSchema),
  getMailSettingsFooter: oc
    .route({
      method: 'GET',
      path: '/mail_settings/footer',
      tags: ['Settings - Mail'],
      summary: 'Retrieve footer mail settings',
      description:
        '**This endpoint allows you to retrieve your current Footer mail settings.**\n\nThe Footer setting will insert a custom footer at the bottom of your text and HTML email message bodies.\n\nYou can insert your HTML or plain text directly using the "Update footer mail settings" endpoint, or you can create the footer using the [Mail Settings menu in the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).',
    })
    .output(MailSettingsFooterSchema),
  patchMailSettingsFooter: oc
    .route({
      method: 'PATCH',
      path: '/mail_settings/footer',
      tags: ['Settings - Mail'],
      summary: 'Update footer mail settings',
      description:
        '**This endpoint allows you to update your current Footer mail settings.**\n\nThe Footer setting will insert a custom footer at the bottom of your text and HTML email message bodies.\n\nYou can insert your HTML or plain text directly using this endpoint, or you can create the footer using the [Mail Settings menu in the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).',
    })
    .input(MailSettingsFooterSchema)
    .output(MailSettingsFooterSchema),
  getMailSettingsForwardBounce: oc
    .route({
      method: 'GET',
      path: '/mail_settings/forward_bounce',
      tags: ['Settings - Mail'],
      summary: 'Retrieve forward bounce mail settings',
      description:
        '**This endpoint allows you to retrieve your current bounce forwarding mail settings.**\n\nEnabling the Forward Bounce setting allows you to specify `email` addresses to which bounce reports will be forwarded. This endpoint returns the email address you have set to receive forwarded bounces and an `enabled` status indicating if the setting is active.',
    })
    .output(MailSettingsForwardBounceSchema),
  patchMailSettingsForwardBounce: oc
    .route({
      method: 'PATCH',
      path: '/mail_settings/forward_bounce',
      tags: ['Settings - Mail'],
      summary: 'Update forward bounce mail settings',
      description:
        '**This endpoint allows you to update your current bounce forwarding mail settings.**\n\nEnabling the Forward Bounce setting allows you to specify an `email` address to which bounce reports will be forwarded.\n\nYou can also configure the Forward Spam mail settings in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).',
    })
    .input(MailSettingsForwardBounceSchema)
    .output(MailSettingsForwardBounceSchema),
  getMailSettingsForwardSpam: oc
    .route({
      method: 'GET',
      path: '/mail_settings/forward_spam',
      tags: ['Settings - Mail'],
      summary: 'Retrieve forward spam mail settings',
      description:
        '**This endpoint allows you to retrieve your current Forward Spam mail settings.**\n\nEnabling the Forward Spam setting allows you to specify `email` addresses to which spam reports will be forwarded. This endpoint returns any email address(es) you have set to receive forwarded spam and an `enabled` status indicating if the setting is active.',
    })
    .output(MailSettingsForwardSpamSchema),
  patchMailSettingsForwardSpam: oc
    .route({
      method: 'PATCH',
      path: '/mail_settings/forward_spam',
      tags: ['Settings - Mail'],
      summary: 'Update forward spam mail settings',
      description:
        '**This endpoint allows you to update your current Forward Spam mail settings.**\n\nEnabling the Forward Spam setting allows you to specify `email` addresses to which spam reports will be forwarded. You can set multiple addresses by passing this endpoint a comma separated list of emails in a single string.\n\n```\n{\n  "email": "address1@example.com, address2@exapmle.com",\n  "enabled": true\n}\n```\n\nThe Forward Spam setting may also be used to receive emails sent to `abuse@` and `postmaster@` role addresses if you have authenticated your domain.\n\nFor example, if you authenticated `example.com` as your root domain and set a custom return path of `sub` for that domain, you could turn on Forward Spam, and any emails sent to `abuse@sub.example.com` or `postmaster@sub.example.com` would be forwarded to the email address you entered in the `email` field.\n\nYou can authenticate your domain using the "Authenticate a domain" endpoint or in the [Sender Authentication section of the Twilio SendGrid App](https://app.sendgrid.com/settings/sender_auth). You can also configure the Forward Spam mail settings in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).',
    })
    .input(MailSettingsForwardSpamSchema)
    .output(MailSettingsForwardSpamSchema),
  getMailSettingsTemplate: oc
    .route({
      method: 'GET',
      path: '/mail_settings/template',
      tags: ['Settings - Mail'],
      summary: 'Retrieve legacy template mail settings',
      description:
        '**This endpoint allows you to retrieve your current legacy email template settings.**\n\nThis setting refers to our original email templates. We currently support more fully featured [Dynamic Transactional Templates](https://sendgrid.com/docs/ui/sending-email/how-to-send-an-email-with-dynamic-transactional-templates/).\n\nThe legacy email template setting wraps an HTML template around your email content. This can be useful for sending out marketing email and/or other HTML formatted messages. For instructions on using legacy templates, see how to ["Create and Edit Legacy Transactional Templates](https://sendgrid.com/docs/ui/sending-email/create-and-edit-legacy-transactional-templates/). For help migrating to our current template system, see ["Migrating from Legacy Templates"](https://sendgrid.com/docs/ui/sending-email/migrating-from-legacy-templates/).',
    })
    .output(MailSettingsTemplateSchema),
  patchMailSettingsTemplate: oc
    .route({
      method: 'PATCH',
      path: '/mail_settings/template',
      tags: ['Settings - Mail'],
      summary: 'Update template mail settings',
      description:
        '**This endpoint allows you to update your current legacy email template settings.**\n\nThis setting refers to our original email templates. We currently support more fully featured [Dynamic Transactional Templates](https://sendgrid.com/docs/ui/sending-email/how-to-send-an-email-with-dynamic-transactional-templates/).\n\nThe legacy email template setting wraps an HTML template around your email content. This can be useful for sending out marketing email and/or other HTML formatted messages. For instructions on using legacy templates, see how to ["Create and Edit Legacy Transactional Templates](https://sendgrid.com/docs/ui/sending-email/create-and-edit-legacy-transactional-templates/). For help migrating to our current template system, see ["Migrating from Legacy Templates"](https://sendgrid.com/docs/ui/sending-email/migrating-from-legacy-templates/).',
    })
    .input(
      z
        .object({
          enabled: z
            .boolean()
            .meta({
              description:
                'Indicates if you want to enable the legacy email template mail setting.',
            })
            .exactOptional(),
          html_content: z
            .string()
            .meta({ description: 'The new HTML content for your legacy email template.' })
            .exactOptional(),
        })
        .meta({ examples: [{ enabled: true, html_content: '<% body %>' }] }),
    )
    .output(
      z.object({
        enabled: z
          .boolean()
          .meta({ description: 'Indicates if the legacy email template mail setting is enabled.' }),
        html_content: z
          .string()
          .meta({ description: 'The HTML content of your legacy email template.' }),
      }),
    ),
  getMailboxProvidersStats: oc
    .route({
      method: 'GET',
      path: '/mailbox_providers/stats',
      tags: ['Stats'],
      summary: 'Retrieve email statistics by mailbox provider.',
      description:
        '**This endpoint allows you to retrieve your email statistics segmented by recipient mailbox provider.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
    })
    .input(
      z.object({
        mailbox_providers: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
        start_date: z.string(),
        end_date: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          date: z
            .string()
            .meta({ description: 'The date that the statistics were gathered.' })
            .exactOptional(),
          stats: z
            .array(
              z.object({
                metrics: AdvancedStatsMailboxProviderSchema.exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'The name of the specific segmentation.' })
                  .exactOptional(),
                type: z.string().meta({ description: 'The type of segmentation.' }).exactOptional(),
              }),
            )
            .meta({ description: 'The list of statistics.' })
            .exactOptional(),
        }),
      ),
    ),
  getMarketingContacts: oc
    .route({
      method: 'GET',
      path: '/marketing/contacts',
      tags: ['Contacts'],
      summary: 'Get Sample Contacts',
      description:
        '**This endpoint will return up to 50 of the most recent contacts uploaded or attached to a list**. \n\nThis list will then be sorted by email address.\n\nThe full contact count is also returned.\n\nPlease note that pagination of the contacts has been deprecated.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
    })
    .output(
      z.object({
        _metadata: SelfmetadataSchema.exactOptional(),
        contact_count: z.int().exactOptional(),
        result: z.array(ContactDetails3Schema).exactOptional(),
      }),
    ),
  putMarketingContacts: oc
    .route({
      method: 'PUT',
      path: '/marketing/contacts',
      tags: ['Contacts'],
      summary: 'Add or Update a Contact',
      description:
        '**This endpoint allows the [upsert](https://en.wiktionary.org/wiki/upsert) (insert or update) of up to 30,000 contacts, or 6MB of data, whichever is lower**. \n\nBecause the creation and update of contacts is an asynchronous process, the response will not contain immediate feedback on the processing of your upserted contacts. Rather, it will contain an HTTP 202 response indicating the contacts are queued for processing or an HTTP 4XX error containing validation errors. Should you wish to get the resulting contact\'s ID or confirm your contacts have been updated or added, you can use the "Get Contacts by Emails" endpoint. \n\nPlease note that custom fields need to have been already created if you wish to set their values for the contacts being upserted. To do this, please use the "Create Custom Field Definition" endpoint.\n\nYou will see a `job_id` in the response to your request. This can be used to check the status of your upsert job. To do so, please use the "Import Contacts Status" endpoint.\n\nIf the contact already exists in the system, any entries submitted via this endpoint will update the existing contact. The contact to update will be determined only by the `email` field and any fields omitted from the request will remain as they were. A contact\'s ID cannot be used to update the contact.\n\nThe email field will be changed to all lower-case. If a contact is added with an email that exists but contains capital letters, the existing contact with the all lower-case email will be updated.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      successStatus: 202,
    })
    .input(
      z.object({
        contacts: z
          .array(ContactRequestSchema)
          .min(1)
          .max(30000)
          .meta({
            description:
              'One or more contacts objects that you intend to upsert. The available fields for a contact, including the required `email` field are described below.',
          }),
        list_ids: z
          .array(z.uuid())
          .meta({ description: 'An array of List ID strings that this contact will be added to.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        job_id: z
          .string()
          .meta({
            description:
              'Indicates that the contacts are queued for processing. Check the job status with the "Import Contacts Status" endpoint.',
          })
          .exactOptional(),
      }),
    ),
  deleteMarketingContacts: oc
    .route({
      method: 'DELETE',
      path: '/marketing/contacts',
      tags: ['Contacts'],
      summary: 'Delete Contacts',
      description:
        '**This endpoint can be used to delete one or more contacts**.\n\nThe query parameter `ids` must set to a comma-separated list of contact IDs for bulk contact deletion.\n\nThe query parameter `delete_all_contacts` must be set to `"true"` to delete **all** contacts. \n\nYou must set either `ids` or `delete_all_contacts`.\n\nDeletion jobs are processed asynchronously.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      successStatus: 202,
    })
    .input(
      z.object({
        delete_all_contacts: z.string().exactOptional(),
        ids: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({ job_id: z.object({}).meta({ description: 'The deletion job ID.' }) })
        .meta({ description: 'The deletion job has been accepted and is being processed.' }),
    ),
  postMarketingContactsBatch: oc
    .route({
      method: 'POST',
      path: '/marketing/contacts/batch',
      tags: ['Contacts'],
      summary: 'Get Batched Contacts by IDs',
      description:
        '**This endpoint is used to retrieve a set of contacts identified by their IDs.**\n\nThis can be more efficient endpoint to get contacts than making a series of individual `GET` requests to the "Get a Contact by ID" endpoint.\n\nYou can supply up to 100 IDs. Pass them into the `ids` field in your request body as an array or one or more strings.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
    })
    .input(
      z
        .object({ ids: z.array(z.string()).max(100) })
        .meta({ description: 'Array of IDs', examples: [{ ids: ['1234', '1235'] }] }),
    )
    .output(z.object({ result: z.array(ContactDetails3Schema).exactOptional() })),
  getMarketingContactsCount: oc
    .route({
      method: 'GET',
      path: '/marketing/contacts/count',
      tags: ['Contacts'],
      summary: 'Get Total Contact Count',
      description:
        '**This endpoint returns the total number of contacts you have stored.**\n\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
    })
    .output(
      z.object({
        billable_breakdown: z
          .object({
            breakdown: z
              .object({})
              .meta({
                description:
                  "A map of each subuser's billable contact usage. Each key is the subuser's ID and each value is the usage thus far this month.",
              })
              .exactOptional(),
            total: z
              .int()
              .meta({ description: "The sum of all the subuser's billable contacts" })
              .exactOptional(),
          })
          .meta({
            description:
              '`billable_breakdown` will only appear to the parent user in an account with subusers.',
          })
          .exactOptional(),
        billable_count: z
          .int()
          .min(0)
          .default(0)
          .meta({ description: 'The count of contacts this month for billing purposes.' })
          .exactOptional(),
        contact_count: z.int().meta({ description: 'The total number of contacts.' }),
      }),
    ),
  getMarketingContactsExports: oc
    .route({
      method: 'GET',
      path: '/marketing/contacts/exports',
      tags: ['Contacts'],
      summary: 'Get All Existing Exports',
      description:
        '**Use this endpoint to retrieve details of all current exported jobs**.\n\nIt will return an array of objects, each of which records an export job in flight or recently completed. \n\nEach object\'s `export_type` field will tell you which kind of export it is and its `status` field will indicate what stage of processing it has reached. Exports which are `ready` will be accompanied by a `urls` field which lists the URLs of the export\'s downloadable files — there will be more than one if you specified a maximum file size in your initial export request.\n\nUse this endpoint if you have exports in flight but do not know their IDs, which are required for the "Export Contacts Status" endpoint.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
    })
    .output(
      z.object({
        _metadata: z
          .object({
            next: z.string().meta({ description: 'Link to next page.' }).exactOptional(),
            prev: z.string().exactOptional(),
            self: z.string().meta({ description: 'Link to this page.' }).exactOptional(),
          })
          .exactOptional(),
        result: z
          .array(
            z.object({
              _metadata: z
                .object({
                  next: z.string().exactOptional(),
                  prev: z.string().exactOptional(),
                  self: z.string().exactOptional(),
                })
                .exactOptional(),
              completed_at: z
                .string()
                .meta({ description: 'This ISO8601 timestamp when the export was completed.' })
                .exactOptional(),
              created_at: z
                .string()
                .meta({ description: 'This ISO8601 timestamp when the export was created.' })
                .exactOptional(),
              expires_at: z
                .string()
                .meta({ description: 'This ISO8601 timestamp when the export expires.' })
                .exactOptional(),
              export_type: z
                .string()
                .meta({
                  description:
                    'Allowed types: `contacts_export`, `list_export`, or `segment_export`.',
                })
                .exactOptional(),
              id: z.string().meta({ description: 'Export jobs ID.' }).exactOptional(),
              lists: z
                .array(
                  z.object({ ID: z.string().exactOptional(), Name: z.string().exactOptional() }),
                )
                .exactOptional(),
              segments: z
                .array(
                  z.object({ ID: z.string().exactOptional(), Name: z.string().exactOptional() }),
                )
                .exactOptional(),
              status: z
                .string()
                .meta({ description: 'Allowed values: `pending`, `ready`, or `failure`.' })
                .exactOptional(),
              urls: z
                .array(z.string())
                .meta({
                  description:
                    'One or more download URLs for the contact file(s) if the status is `ready`.',
                })
                .exactOptional(),
              user_id: z.string().meta({ description: 'User ID.' }).exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  postMarketingContactsExports: oc
    .route({
      method: 'POST',
      path: '/marketing/contacts/exports',
      tags: ['Contacts'],
      summary: 'Export Contacts',
      description:
        '**Use this endpoint to export lists or segments of contacts**.\n\nIf you would just like to have a link to the exported list sent to your email set the `notifications.email` option to `true` in the `POST` payload.\n\nIf you would like to download the list, take the `id` that is returned and use the "Export Contacts Status" endpoint to get the `urls`. Once you have the list of URLs, make a `GET` request to each URL provided to download your CSV file(s).\n\nYou specify the segements and or/contact lists you wish to export by providing the relevant IDs in, respectively, the `segment_ids` and `list_ids` fields in the request body.\n\nThe lists will be provided in either JSON or CSV files. To specify which of these you would required, set the request body `file_type` field to `json` or `csv`.\n\nYou can also specify a maximum file size (in MB). If the export file is larger than this, it will be split into multiple files.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      successStatus: 202,
    })
    .input(
      z.object({
        file_type: z
          .enum(['csv', 'json'])
          .default('csv')
          .meta({ description: 'File type for export file. Choose from `json` or `csv`.' })
          .exactOptional(),
        list_ids: z
          .array(z.uuid())
          .meta({ description: 'IDs of the contact lists you want to export.' })
          .exactOptional(),
        max_file_size: z
          .int()
          .default(5000)
          .meta({
            description:
              'The maximum size of an export file in MB. Note that when this option is specified, multiple output files may be returned from the export.',
          })
          .exactOptional(),
        notifications: z.object({ email: z.boolean().exactOptional() }).exactOptional(),
        segment_ids: z
          .array(z.string())
          .meta({ description: 'IDs of the contact segments you want to export.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        _metadata: MetadataSchema,
        id: z.string().meta({ description: 'The ID of the export job.' }).exactOptional(),
      }),
    ),
  getMarketingContactsExportsId: oc
    .route({
      method: 'GET',
      path: '/marketing/contacts/exports/{id}',
      tags: ['Contacts'],
      summary: 'Export Contacts Status',
      description:
        '**This endpoint can be used to check the status of a contact export job**. \n\nTo use this call, you will need the `id` from the "Export Contacts" call.\n\nIf you would like to download a list, take the `id` that is returned from the "Export Contacts" endpoint and make an API request here to get the `urls`. Once you have the list of URLs, make a `GET` request on each URL to download your CSV file(s).\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
    })
    .input(z.object({ id: z.string() }))
    .output(ContactExportSchema),
  putMarketingContactsImports: oc
    .route({
      method: 'PUT',
      path: '/marketing/contacts/imports',
      tags: ['Contacts'],
      summary: 'Import Contacts',
      description:
        '**This endpoint allows a CSV upload containing up to one million contacts or 5GB of data, whichever is smaller.**\n\nImports take place asynchronously: the endpoint returns a URL (`upload_uri`) and HTTP headers (`upload_headers`) which can subsequently be used to `PUT` a file of contacts to be  imported into our system.\n\nUploaded CSV files may also be [gzip-compressed](https://en.wikipedia.org/wiki/Gzip).\n\nIn either case, you must include the field `file_type` with the value `csv` in your request body.\n\nThe `field_mappings` paramter is a respective list of field definition IDs to map the uploaded CSV columns to. It allows you to use CSVs where one or more columns are skipped (`null`) or remapped to the contact field. \n\nFor example, if `field_mappings` is set to `[null, "w1", "_rf1"]`, this means skip column 0, map column 1 to the custom field with the ID `w1`, and map column 2 to the reserved field with the ID `_rf1`. See the "Get All Field Definitions" endpoint to fetch your custom and reserved field IDs to use with `field_mappings`.\n\nOnce you recieve the response body you can then initiate a **second** API call where you use the supplied URL and HTTP header to upload your file. For example:\n\n`curl --upload-file "file/path.csv" "URL_GIVEN" -H \'HEADER_GIVEN\'`\n\nIf you\'d like to monitor the status of your import job, use the `job_id` and the "Import Contacts Status" endpoint.\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
    })
    .input(
      z.object({
        field_mappings: z
          .array(z.union([z.string(), z.any().nullable()]))
          .min(1)
          .meta({ description: 'Import file header to reserved/custom field mapping.' }),
        file_type: z.literal('csv').meta({ description: 'Upload file type.' }),
        list_ids: z
          .array(z.string())
          .meta({ description: 'All contacts will be added to each of the specified lists.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        job_id: z.string().meta({ description: 'The ID of the import job.' }).exactOptional(),
        upload_headers: z
          .array(z.object({ header: z.string(), value: z.string() }))
          .meta({ description: 'A list of headers that must be included in PUT request.' })
          .exactOptional(),
        upload_uri: z
          .string()
          .meta({ description: 'The URI to PUT the upload file to.' })
          .exactOptional(),
      }),
    ),
  getMarketingContactsImportsId: oc
    .route({
      method: 'GET',
      path: '/marketing/contacts/imports/{id}',
      tags: ['Contacts'],
      summary: 'Import Contacts Status',
      description:
        '**This endpoint can be used to check the status of a contact import job**. \n\nUse the `job_id` from the "Import Contacts," "Add or Update a Contact," or "Delete Contacts" endpoints as the `id` in the path parameter.\n\nIf there is an error with your `PUT` request, download the `errors_url` file and open it to view more details.\n\nThe job `status` field indicates whether the job is `pending`, `completed`, `errored`, or `failed`. \n\nPending means not started. Completed means finished without any errors. Errored means finished with some errors. Failed means finshed with all errors, or the job was entirely unprocessable: for example, if you attempt to import file format we do not support.\n\nThe `results` object will have fields depending on the job type.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
    })
    .input(z.object({ id: z.string() }))
    .output(ContactImportSchema),
  postMarketingContactsSearch: oc
    .route({
      method: 'POST',
      path: '/marketing/contacts/search',
      tags: ['Contacts'],
      summary: 'Search Contacts',
      description:
        "**Use this endpoint to locate contacts**.\n\nThe request body's `query` field accepts valid [SGQL](https://sendgrid.com/docs/for-developers/sending-email/segmentation-query-language/) for searching for a contact.\n\nBecause contact emails are stored in lower case, using SGQL to search by email address requires the provided email address to be in lower case. The SGQL `lower()` function can be used for this.\n\nOnly the first 50 contacts that meet the search criteria will be returned.\n\nIf the query takes longer than 20 seconds, a `408 Request Timeout` status will be returned.\n\nFormatting the `created_at` and `updated_at` values as Unix timestamps is deprecated. Instead they are returned as ISO format as string.\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.",
    })
    .input(
      z
        .object({ query: z.string() })
        .meta({
          examples: [
            {
              query:
                "email LIKE 'ENTER_COMPLETE_OR_PARTIAL_EMAIL_ADDRESS_HERE%' AND CONTAINS(list_ids, 'YOUR_LIST_IDs')",
            },
          ],
        }),
    )
    .output(
      z.object({
        _metadata: SelfmetadataSchema.exactOptional(),
        contact_count: z.number().meta({ description: 'The total number of contacts matched.' }),
        result: z.array(ContactDetails3Schema).exactOptional(),
      }),
    ),
  postMarketingContactsSearchEmails: oc
    .route({
      method: 'POST',
      path: '/marketing/contacts/search/emails',
      tags: ['Contacts'],
      summary: 'Get Contacts by Emails',
      description:
        '**This endpoint allows you to retrieve up to 100 contacts matching the searched `email` address(es), including any `alternate_emails`.** \n\nEmail addresses are unique to a contact, meaning this endpoint can treat an email address as a primary key to search by. The contact object associated with the address, whether it is their `email` or one of their `alternate_emails` will be returned if matched.\n\nEmail addresses in the search request do not need to match the case in which they\'re stored, but the email addresses in the result will be all lower case. Empty strings are excluded from the search and will not be returned.\n\nThis endpoint should be used in place of the "Search Contacts" endpoint when you can provide exact email addresses and do not need to include other [Segmentation Query Language (SGQL)](https://sendgrid.com/docs/for-developers/sending-email/segmentation-query-language/) filters when searching.\n\nIf you need to access a large percentage of your contacts, we recommend exporting your contacts with the "Export Contacts" endpoint and filtering the results client side.\n\nThis endpoint returns a `200` status code when any contacts match the address(es) you supplied. When searching multiple addresses in a single request, it is possible that some addresses will match a contact while others will not. When a partially successful search like this is made, the matching contacts are returned in an object and an error message is returned for the email address(es) that are not found. \n\nThis endpoint returns a `404` status code when no contacts are found for the provided email address(es).\n\nA `400` status code is returned if any searched addresses are invalid.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
    })
    .input(
      z
        .object({
          emails: z
            .array(z.string().max(100))
            .meta({
              description:
                'One or more primary emails and/or alternate emails to search through your contacts for.',
            }),
        })
        .meta({
          description: '',
          examples: [
            { emails: ['jane_doe@example.com', 'john_doe@example.com', 'joann_doe@example.com'] },
          ],
        }),
    )
    .output(z.object({ result: z.strictObject({}).exactOptional() })),
  getMarketingContactsId: oc
    .route({
      method: 'GET',
      path: '/marketing/contacts/{id}',
      tags: ['Contacts'],
      summary: 'Get a Contact by ID',
      description:
        '**This endpoint returns the full details and all fields for the specified contact**.\n\nThe "Get Contacts by Emails" endpoint can be used to get the ID of a contact.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
    })
    .input(z.object({ id: z.string() }))
    .output(ContactDetails3Schema),
  getMarketingFieldDefinitions: oc
    .route({
      method: 'GET',
      path: '/marketing/field_definitions',
      tags: ['Custom Fields'],
      summary: 'Get All Field Definitions',
      description: '**This endpoint retrieves all defined Custom Fields and Reserved Fields.**',
    })
    .output(
      z
        .looseObject({
          _metadata: MetadataSchema.exactOptional(),
          custom_fields: z.array(CustomFieldDefinitionsResponseSchema),
          reserved_fields: ReservedFieldDefinitionsResponseSchema,
        })
        .refine((val) => Object.keys(val).length >= 0)
        .refine((val) => Object.keys(val).length <= 120),
    ),
  postMarketingFieldDefinitions: oc
    .route({
      method: 'POST',
      path: '/marketing/field_definitions',
      tags: ['Custom Fields'],
      summary: 'Create Custom Field Definition',
      description:
        '**This endpoint creates a new custom field definition.**\n\nCustom field definitions are created with the given `name` and `field_type`. Although field names are stored in a case-sensitive manner, all field names must be case-insensitively unique. This means you may create a field named `CamelCase` or `camelcase`, but not both. Additionally, a Custom Field name cannot collide with any Reserved Field names. You should save the returned `id` value in order to update or delete the field at a later date. You can have up to 120 custom fields.\n\nThe custom field name should be created using only alphanumeric characters (A-Z and 0-9) and underscores (\\_). Custom fields can only begin with letters  A-Z or underscores (_). The field type can be date, text, or number fields. The field type is important for creating segments from your contact database.\n\n**Note: Creating a custom field that begins with a number will cause issues with sending in Marketing Campaigns.**',
    })
    .input(
      z
        .object({
          field_type: z.enum(['Text', 'Number', 'Date']),
          name: z.string().min(1).max(100),
        })
        .meta({ examples: [{ field_type: 'Text', name: 'custom_field_name' }] }),
    )
    .output(
      z.intersection(
        CustomFieldDefinitionsResponseSchema,
        z.object({ _metadata: MetadataSchema.exactOptional() }),
      ),
    ),
  deleteMarketingFieldDefinitionsCustomFieldId: oc
    .route({
      method: 'DELETE',
      path: '/marketing/field_definitions/{custom_field_id}',
      tags: ['Custom Fields'],
      summary: 'Delete Custom Field Definition',
      description:
        '**This endpoint deletes a defined Custom Field.**\n\nYou cand delete only Custom Fields; Reserved Fields cannot be deleted.',
      successStatus: 204,
    })
    .input(z.object({ custom_field_id: z.string() })),
  patchMarketingFieldDefinitionsCustomFieldId: oc
    .route({
      method: 'PATCH',
      path: '/marketing/field_definitions/{custom_field_id}',
      tags: ['Custom Fields'],
      summary: 'Update Custom Field Definition',
      description:
        '**This endopoint allows you to update a defined Custom Field.**\n\nOnly your Custom fields can be modified; Reserved Fields cannot be updated.',
    })
    .input(z.object({ custom_field_id: z.string(), name: z.string().min(1).max(100) }))
    .output(
      z.intersection(
        CustomFieldDefinitionsResponseSchema,
        z.object({ _metadata: MetadataSchema.exactOptional() }),
      ),
    ),
  getMarketingLists: oc
    .route({
      method: 'GET',
      path: '/marketing/lists',
      tags: ['Lists'],
      summary: 'Get All Lists',
      description: '**This endpoint returns an array of all of your contact lists.**',
    })
    .input(
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        _metadata: MetadataSchema.exactOptional(),
        result: z.array(ListSchema).exactOptional(),
      }),
    ),
  postMarketingLists: oc
    .route({
      method: 'POST',
      path: '/marketing/lists',
      tags: ['Lists'],
      summary: 'Create List',
      description:
        '**This endpoint creates a new contacts list.**\n\nOnce you create a list, you can use the UI to [trigger an automation](https://sendgrid.com/docs/ui/sending-email/getting-started-with-automation/#create-an-automation) every time you add a new contact to the list.\n\nA link to the newly created object is in `_metadata`.',
    })
    .input(
      z
        .object({
          name: z.string().min(1).max(100).meta({ description: 'Your name for your list' }),
        })
        .meta({ examples: [{ name: 'list-name' }] }),
    )
    .output(ListSchema),
  getMarketingListsId: oc
    .route({
      method: 'GET',
      path: '/marketing/lists/{id}',
      tags: ['Lists'],
      summary: 'Get a List by ID',
      description:
        '**This endpoint returns data about a specific list.**\n\nSetting the optional parameter `contact_sample=true` returns the `contact_sample` in the response body. Up to fifty of the most recent contacts uploaded or attached to a list will be returned, sorted alphabetically, by email address.\n\nThe full contact count is also returned.',
    })
    .input(
      z.object({ id: z.string(), contact_sample: z.stringbool().default(false).exactOptional() }),
    )
    .output(
      z.intersection(
        ListSchema,
        z.object({ contact_sample: ContactDetails2Schema.exactOptional() }),
      ),
    ),
  deleteMarketingListsId: oc
    .route({
      method: 'DELETE',
      path: '/marketing/lists/{id}',
      tags: ['Lists'],
      summary: 'Delete a list',
      description:
        '**This endpoint allows you to deletes a specific list.**\n\nOptionally, you can also delete contacts associated to the list. The query parameter, `delete_contacts=true`, will delete the list and start an asynchronous job to delete associated contacts.',
    })
    .input(
      z.object({ id: z.string(), delete_contacts: z.stringbool().default(false).exactOptional() }),
    )
    .output(
      z
        .object({
          job_id: z.string().meta({ description: 'job_id of the async job' }).exactOptional(),
        })
        .meta({ description: 'The delete has been accepted and is processing.' }),
    ),
  patchMarketingListsId: oc
    .route({
      method: 'PATCH',
      path: '/marketing/lists/{id}',
      tags: ['Lists'],
      summary: 'Update List',
      description: '**This endpoint updates the name of a list.**',
    })
    .input(
      z.object({
        id: z.string(),
        name: z.string().meta({ description: 'Your name for your list.' }).exactOptional(),
      }),
    )
    .output(ListSchema),
  deleteMarketingListsIdContacts: oc
    .route({
      method: 'DELETE',
      path: '/marketing/lists/{id}/contacts',
      tags: ['Lists'],
      summary: 'Remove Contacts from a List',
      description:
        '**This endpoint allows you to remove contacts from a given list.**\n\nThe contacts will not be deleted. Only their list membership will be changed.',
      successStatus: 202,
    })
    .input(z.object({ id: z.string(), contact_ids: z.string().min(1) }))
    .output(
      z
        .object({
          job_id: z.string().meta({ description: 'job_id of the async job' }).exactOptional(),
        })
        .meta({ description: 'The removal is accepted and processing.' }),
    ),
  getMarketingListsIdContactsCount: oc
    .route({
      method: 'GET',
      path: '/marketing/lists/{id}/contacts/count',
      tags: ['Lists'],
      summary: 'Get List Contact Count',
      description: '**This endpoint returns the number of contacts on a specific list.**',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.object({ billable_count: z.int().exactOptional(), contact_count: z.int().exactOptional() }),
    ),
  getMarketingSegments: oc
    .route({
      method: 'GET',
      path: '/marketing/segments',
      tags: ['segmenting contacts', 'Segmenting Contacts'],
      summary: 'Get List of Segments',
      description:
        '**This endpoint allows you to retrieve a list of segments.**\n\nThe query param `parent_list_ids` is treated as a filter.  Any match will be returned.  0 matches will return a response code of 200 with an empty `results` array.\n\n`parent_list_ids` | `no_parent_list_id` | `result`\n-----------------:|:--------------------:|:-------------\nempty | false | all segments\nvalues | false | segments filtered by list_ids\nvalues | true | segments filtered by list_ids and segments with no parent list_ids\nempty | true | segments with no parent list_ids',
    })
    .input(
      z.object({
        parent_list_ids: z.string().exactOptional(),
        no_parent_list_id: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z
          .array(SegmentSummarySchema)
          .min(0)
          .refine((val) => new Set(val).size === val.length),
      }),
    ),
  postMarketingSegments: oc
    .route({
      method: 'POST',
      path: '/marketing/segments',
      tags: ['segmenting contacts', 'Segmenting Contacts'],
      summary: 'Create Segment',
      description: '**This endpoint allows you to create a segment.**',
      successStatus: 201,
    })
    .input(
      z.intersection(
        SegmentWriteV2Schema,
        z.object({
          parent_list_id: z
            .uuid()
            .length(36)
            .meta({
              description:
                'The id of the list if this segment is a child of a list.  This implies the query is rewritten as `(${query_dsl}) AND CONTAINS(list_ids, ${parent_list_id})`',
            })
            .exactOptional(),
        }),
      ),
    )
    .output(FullSegmentSchema),
  getMarketingSegments20: oc
    .route({
      method: 'GET',
      path: '/marketing/segments/2.0',
      tags: ['Segmenting Contacts V2 - Beta'],
      summary: 'Get List of Segments',
      description:
        "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**\n\nThe query param `parent_list_ids` is treated as a filter.  Any match will be returned.  0 matches will return a response code of 200 with an empty `results` array.\n\n`parent_list_ids` | `no_parent_list_id` | `result`\n-----------------:|:--------------------:|:-------------\nempty | false | all segments\nvalues | false | segments filtered by list_ids\nvalues | true | segments filtered by list_ids and segments with no parent list_ids\nempty | true | segments with no parent list_ids",
    })
    .input(
      z.object({
        parent_list_ids: z.string().exactOptional(),
        no_parent_list_id: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(AllSegmentsResponseSchema),
  postMarketingSegments20: oc
    .route({
      method: 'POST',
      path: '/marketing/segments/2.0',
      tags: ['Segmenting Contacts V2 - Beta'],
      summary: 'Create Segment',
      description:
        "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**\n\nSegment `name` has to be unique. A user can not create a new segment with an existing segment name.",
      successStatus: 201,
    })
    .input(SegmentWriteV2Schema)
    .output(SegmentResponseSchema),
  getMarketingSegments20SegmentId: oc
    .route({
      method: 'GET',
      path: '/marketing/segments/2.0/{segment_id}',
      tags: ['Segmenting Contacts V2 - Beta'],
      summary: 'Get Segment by ID',
      description:
        "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**",
    })
    .input(z.object({ segment_id: z.string(), contacts_sample: z.stringbool().exactOptional() }))
    .output(SegmentResponseSchema),
  deleteMarketingSegments20SegmentId: oc
    .route({
      method: 'DELETE',
      path: '/marketing/segments/2.0/{segment_id}',
      tags: ['Segmenting Contacts V2 - Beta'],
      summary: 'Delete segment',
      description:
        "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**",
      successStatus: 202,
    })
    .input(z.object({ segment_id: z.string() })),
  patchMarketingSegments20SegmentId: oc
    .route({
      method: 'PATCH',
      path: '/marketing/segments/2.0/{segment_id}',
      tags: ['Segmenting Contacts V2 - Beta'],
      summary: 'Update Segment',
      description:
        "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**\n\nSegment `name` has to be unique. A user can not create a new segment with an existing segment name.",
    })
    .input(
      z.object({
        segment_id: z.string(),
        name: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'Name of the segment.' })
          .exactOptional(),
        query_dsl: z
          .string()
          .meta({
            description: 'SQL query which will filter contacts based on the conditions provided',
          })
          .exactOptional(),
      }),
    )
    .output(SegmentResponseSchema),
  postMarketingSegmentsDelete: oc
    .route({
      method: 'POST',
      path: '/marketing/segments/delete',
      tags: ['Segmenting Contacts'],
      summary: 'Bulk Delete Segments',
      description:
        'This endpoint allows you to delete segments in bulk.\n\nIf the segments are used by automations or the segments do not exist in the database, the segment IDs that could not be deleted along with automation IDs that are associated to those segments will be returned.',
    })
    .input(
      z
        .object({ ids: z.array(z.uuid()).exactOptional() })
        .meta({
          examples: [
            {
              ids: [
                'a14dcc63-d651-4c57-9826-4a3705f5c78d',
                'f3de551e-dc5c-4d42-bd08-c7f87f87f0e8',
                '1b8107b5-adf4-401c-8865-fa84ba178fb9',
                'd7900715-c904-4728-acff-9ab79627579e',
                '16641f5b-cfa3-41b9-9626-244488ee85b1',
              ],
            },
          ],
        }),
    )
    .output(
      z.object({
        errors: z
          .array(
            z.object({
              error: z
                .string()
                .meta({
                  description:
                    'error message that indicates why segment cannot be deleted ("in-use", "segment not found", "invalid uuid")',
                })
                .exactOptional(),
              id: z.string().meta({ description: 'Segment ID' }).exactOptional(),
              resources: z
                .object({
                  ids: z
                    .array(z.string())
                    .meta({ description: 'the resource ids' })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({ description: 'the type of resource in use (e.g., "automation")' })
                    .exactOptional(),
                })
                .meta({ description: 'resources in which segment is being used' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  getMarketingSegmentsSegmentId: oc
    .route({
      method: 'GET',
      path: '/marketing/segments/{segment_id}',
      tags: ['segmenting contacts', 'Segmenting Contacts'],
      summary: 'Get Segment by ID',
      description: '**This endpoint allows you to retrieve a single segment by ID.**',
    })
    .input(
      z.object({ segment_id: z.uuid().length(36), query_json: z.stringbool().exactOptional() }),
    )
    .output(FullSegmentSchema),
  deleteMarketingSegmentsSegmentId: oc
    .route({
      method: 'DELETE',
      path: '/marketing/segments/{segment_id}',
      tags: ['segmenting contacts', 'Segmenting Contacts'],
      summary: 'Delete Segment',
      description:
        '**This endpoint allows you to delete a segment by `segment_id`.**\n\nNote that deleting a segment does not delete the contacts associated with the segment by default. Contacts associated with a deleted segment will remain in your list of all contacts and any other segments they belong to.',
      successStatus: 202,
    })
    .input(z.object({ segment_id: z.uuid().length(36) }))
    .output(z.object({})),
  patchMarketingSegmentsSegmentId: oc
    .route({
      method: 'PATCH',
      path: '/marketing/segments/{segment_id}',
      tags: ['segmenting contacts', 'Segmenting Contacts'],
      summary: 'Update Segment',
      description:
        '**This endpoint allows you to update a segment.**\n\nSegment `name` needs to be unique. A user can not update a segment name to an existing one.',
    })
    .input(
      z.object({
        segment_id: z.uuid().length(36),
        name: z.string().min(1).max(100).meta({ description: 'Name of the segment.' }),
        parent_list_ids: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
          })
          .exactOptional(),
        query_dsl: z
          .string()
          .meta({
            description: 'SQL query which will filter contacts based on the conditions provided',
          }),
      }),
    )
    .output(FullSegmentSchema),
  postMarketingSenders: oc
    .route({
      method: 'POST',
      path: '/marketing/senders',
      tags: ['Senders'],
      summary: 'Create a Sender Identity',
      description:
        '**This endpoint allows you to create a new sender identity.**\n\n*You may create up to 100 unique sender identities.*\n\nSender identities are required to be verified before use. If your domain has been authenticated, a new sender identity will auto verify on creation. Otherwise an email will be sent to the `from.email`.',
      successStatus: 201,
    })
    .input(
      z
        .object({
          address: z.string().meta({ description: 'The physical address of the sender identity.' }),
          address_2: z
            .string()
            .meta({ description: 'Additional sender identity address information.' })
            .exactOptional(),
          city: z.string().meta({ description: 'The city of the sender identity.' }),
          country: z.string().meta({ description: 'The country of the sender identity.' }),
          from: z.object({
            email: z
              .string()
              .meta({
                description:
                  'This is where the email will appear to originate from for your recipient',
              }),
            name: z
              .string()
              .meta({
                description:
                  'This is the name appended to the from email field. IE - Your name or company name.',
              }),
          }),
          nickname: z
            .string()
            .meta({ description: 'A nickname for the sender identity. Not used for sending.' }),
          reply_to: z
            .object({
              email: z
                .string()
                .meta({ description: 'This is the email that your recipient will reply to.' }),
              name: z
                .string()
                .meta({
                  description:
                    'This is the name appended to the reply to email field. IE - Your name or company name.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          state: z
            .string()
            .meta({ description: 'The state of the sender identity.' })
            .exactOptional(),
          zip: z
            .string()
            .meta({ description: 'The zipcode of the sender identity.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              address: '1234 Fake St.',
              address_2: '',
              city: 'San Francisco',
              country: 'United States',
              from: { email: 'orders@example.com', name: 'Example Orders' },
              nickname: 'Example Orders',
              reply_to: { email: 'support@example.com', name: 'Example Support' },
              state: 'CA',
              zip: '94105',
            },
          ],
        }),
    )
    .output(SenderIDSchema),
  getMarketingSinglesends: oc
    .route({
      method: 'GET',
      path: '/marketing/singlesends',
      tags: ['Single Sends'],
      summary: 'Get All Single Sends',
      description:
        "**This endpoint allows you to retrieve all your Single Sends.**\n\nReturns all of your Single Sends with condensed details about each, including the Single Sends' IDs. For more details about an individual Single Send, pass the Single Send's ID to the `/marketing/singlesends/{id}` endpoint.",
    })
    .input(
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        _metadata: MetadataSchema.exactOptional(),
        result: z.array(SinglesendResponseShortSchema).exactOptional(),
      }),
    ),
  postMarketingSinglesends: oc
    .route({
      method: 'POST',
      path: '/marketing/singlesends',
      tags: ['Single Sends'],
      summary: 'Create Single Send',
      description:
        '**This endpoint allows you to create a new Single Send.**\n\nPlease note that if you are migrating from the previous version of Single Sends, you no longer need to pass a template ID with your request to this endpoint. Instead, you will pass all template data in the `email_config` object.',
      successStatus: 201,
    })
    .input(SinglesendRequestSchema)
    .output(SinglesendResponseSchema),
  deleteMarketingSinglesends: oc
    .route({
      method: 'DELETE',
      path: '/marketing/singlesends',
      tags: ['Single Sends'],
      summary: 'Bulk Delete Single Sends',
      description:
        "**This endpoint allows you to delete multiple Single Sends using an array of Single Sends IDs.**\n\nTo first retrieve all your Single Sends' IDs, you can make a GET request to the `/marketing/singlensends` endpoint.\n\nPlease note that a DELETE request is permanent, and your Single Sends will not be recoverable after deletion.",
      successStatus: 204,
    })
    .input(
      z.object({
        ids: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).min(1).max(50),
            ),
          )
          .exactOptional(),
      }),
    ),
  getMarketingSinglesendsCategories: oc
    .route({
      method: 'GET',
      path: '/marketing/singlesends/categories',
      tags: ['Single Sends'],
      summary: 'Get All Categories',
      description:
        '**This endpoint allows you to retrieve all the categories associated with your Single Sends.**\n\nThis endpoint will return your latest 1,000 categories.',
    })
    .output(
      z.object({
        categories: z
          .array(z.string())
          .max(1000)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'list of latest one thousand unique categories associated with all Single Sends in ascending order',
          })
          .exactOptional(),
      }),
    ),
  postMarketingSinglesendsSearch: oc
    .route({
      method: 'POST',
      path: '/marketing/singlesends/search',
      tags: ['Single Sends'],
      summary: 'Get Single Sends Search',
      description:
        '**This endpoint allows you to search for Single Sends based on specified criteria.**\n\nYou can search for Single Sends by passing a combination of values using the `name`, `status`, and `categories` request body fields.\n\nFor example, if you want to search for all Single Sends that are "drafts" or "scheduled" and also associated with the category "shoes," your request body may look like the example below.\n\n```javascript\n{\n  "status": [\n    "draft",\n    "scheduled"\n  ],\n  "categories": [\n    "shoes"\n  ],\n}\n```',
    })
    .input(
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
        categories: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'categories to associate with this Single Send, match any single send that has at least one of the categories',
          })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'leading and trailing wildcard search on name of the Single Send' })
          .exactOptional(),
        status: z
          .array(z.enum(['draft', 'scheduled', 'triggered']))
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'current status of the Single Send' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        _metadata: MetadataSchema.exactOptional(),
        result: z.array(SinglesendResponseShortSchema).exactOptional(),
      }),
    ),
  getMarketingSinglesendsId: oc
    .route({
      method: 'GET',
      path: '/marketing/singlesends/{id}',
      tags: ['Single Sends'],
      summary: 'Get Single Send by ID',
      description:
        '**This endpoint allows you to retrieve details about one Single Send using a Single Send ID.**\n\nYou can retrieve all of your Single Sends by making a GET request to the `/marketing/singlesends` endpoint.',
    })
    .input(z.object({ id: z.string() }))
    .output(SinglesendResponseSchema),
  postMarketingSinglesendsId: oc
    .route({
      method: 'POST',
      path: '/marketing/singlesends/{id}',
      tags: ['Single Sends'],
      summary: 'Duplicate Single Send',
      description:
        "**This endpoint allows you to duplicate an existing Single Send using its Single Send ID.**\n\nDuplicating a Single Send is useful when you want to create a Single Send but don't want to start from scratch. Once duplicated, you can update or edit the Single Send by making a PATCH request to the `/marketing/singlesends/{id}` endpoint.\n \nIf you leave the `name` field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text “Copy of ” prepended to it. The `name` field length is limited to 100 characters, so the end of the new Single Send name, including “Copy of ”, will be trimmed if the name exceeds this limit.",
      successStatus: 201,
    })
    .input(
      z.object({
        id: z.string(),
        name: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              "The name of the duplicate Single Send. If you choose to leave the name field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text 'Copy of ' prepended to it. The end of the new Single Send name, including 'Copy of ', will be trimmed if the name exceeds the character limit.",
          })
          .exactOptional(),
      }),
    )
    .output(SinglesendResponseSchema),
  deleteMarketingSinglesendsId: oc
    .route({
      method: 'DELETE',
      path: '/marketing/singlesends/{id}',
      tags: ['Single Sends'],
      summary: 'Delete Single Send by ID',
      description:
        "**This endpoint allows you to delete one Single Send using a Single Send ID.**\n\nTo first retrieve all your Single Sends' IDs, you can make a GET request to the `/marketing/singlensends` endpoint.\n\nPlease note that a `DELETE` request is permanent, and your Single Send will not be recoverable after deletion.",
      successStatus: 204,
    })
    .input(z.object({ id: z.string() })),
  patchMarketingSinglesendsId: oc
    .route({
      method: 'PATCH',
      path: '/marketing/singlesends/{id}',
      tags: ['Single Sends'],
      summary: 'Update Single Send',
      description:
        '**This endpoint allows you to update a Single Send using a Single Send ID.**\n\nYou only need to pass the fields you want to update. Any blank/missing fields will remain unaltered.',
      successStatus: 202,
    })
    .input(
      z.object({
        id: z.string(),
        categories: z
          .array(z.string())
          .max(10)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The categories to associate with this Single Send.' })
          .exactOptional(),
        email_config: z
          .object({
            custom_unsubscribe_url: z
              .url()
              .nullable()
              .meta({
                description:
                  'The URL allowing recipients to unsubscribe — you must provide this or the `suppression_group_id`.',
              })
              .exactOptional(),
            design_id: z
              .string()
              .meta({
                description:
                  'A `design_id` can be used in place of `html_content`, `plain_content`, and/or `subject`. You can retrieve a design\'s ID from the ["List Designs" endpoint](https://sendgrid.api-docs.io/v3.0/designs-api/list-designs) or by pulling it from the design\'s detail page URL in the Marketing Campaigns App.',
              })
              .exactOptional(),
            editor: z
              .enum(['code', 'design'])
              .default('code')
              .meta({
                description:
                  'The editor — `"design"` or `"code"` — used to modify the Single Send\'s design in the Marketing Campaigns App.',
              })
              .exactOptional(),
            generate_plain_content: z
              .boolean()
              .default(true)
              .meta({
                description:
                  'If set to `true`, `plain_content` is always generated from `html_content`. If set to false, `plain_content` is not altered.',
              })
              .exactOptional(),
            html_content: z
              .string()
              .meta({
                description:
                  'The HTML content of the Single Send. Do not include this field when using a `design_id`.',
              })
              .exactOptional(),
            ip_pool: z
              .string()
              .nullable()
              .meta({
                description: 'The name of the IP Pool from which the Single Send emails are sent.',
              })
              .exactOptional(),
            plain_content: z
              .string()
              .meta({
                description:
                  'The plain text content of the Single Send. Do not include this field when using a `design_id`.',
              })
              .exactOptional(),
            sender_id: z
              .int()
              .nullable()
              .meta({
                description:
                  'The ID of the verified Sender. You can retrieve a verified Sender\'s ID from the ["Get Verified Senders" endpoint](https://sendgrid.api-docs.io/v3.0/sender-verification/get-verified-senders) or by pulling it from the Sender\'s detail page URL in the SendGrid App.',
              })
              .exactOptional(),
            subject: z
              .string()
              .meta({
                description:
                  'The subject line of the Single Send. Do not include this field when using a `design_id`.',
              })
              .exactOptional(),
            suppression_group_id: z
              .int()
              .nullable()
              .meta({
                description:
                  'The ID of the Suppression Group to allow recipients to unsubscribe — you must provide this or the `custom_unsubscribe_url`.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        name: z.string().min(1).max(100).meta({ description: 'The name of the Single Send.' }),
        send_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The ISO 8601 time at which to send the Single Send — this must be set for a future time.',
          })
          .exactOptional(),
        send_to: z
          .object({
            all: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Set to `true` to send to All Contacts. If set to `false`, at least one `list_ids` or `segment_ids` value must be provided before the Single Send is scheduled to be sent to recipients.',
              })
              .exactOptional(),
            list_ids: z
              .array(z.uuid())
              .max(10)
              .meta({ description: 'The recipient List IDs that will receive the Single Send.' })
              .exactOptional(),
            segment_ids: z
              .array(z.uuid())
              .max(10)
              .meta({ description: 'The recipient Segment IDs that will receive the Single Send.' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(SinglesendResponseSchema),
  putMarketingSinglesendsIdSchedule: oc
    .route({
      method: 'PUT',
      path: '/marketing/singlesends/{id}/schedule',
      tags: ['Single Sends'],
      summary: 'Schedule Single Send',
      description:
        '**This endpoint allows you to schedule a Single Send for future delivery using a Single Send ID.**\n\nTo schedule a Single Send, you must pass a date string in ISO 8601 time format (yyyy-MM-ddTHH:mm:ssZ)  using the required `send_at` field. For example, the ISO 8601 format for 9:00 AM UTC on May 6, 2020 would be `2020-05-06T09:00:00Z`. You may also pass the string `"now"` to send the Single Send immediately.',
      successStatus: 201,
    })
    .input(
      z.object({
        id: z.string(),
        send_at: z
          .literal('now')
          .meta({
            description:
              'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
          }),
      }),
    )
    .output(
      z.object({
        send_at: z.iso.datetime({ offset: true }).meta({ description: '' }).exactOptional(),
        status: z.literal('scheduled').exactOptional(),
      }),
    ),
  deleteMarketingSinglesendsIdSchedule: oc
    .route({
      method: 'DELETE',
      path: '/marketing/singlesends/{id}/schedule',
      tags: ['Single Sends'],
      summary: 'Delete Single Send Schedule',
      description:
        '**This endpoint allows you to cancel a scheduled Single Send using a Single Send ID.**\n\nMaking a DELETE request to this endpoint will cancel the scheduled sending of a Single Send. The request will not delete the Single Send itself. Deleting a Single Send can be done by passing a DELETE request to `/marketing/singlesends/{id}`.',
    })
    .input(z.object({ id: z.string() }))
    .output(SinglesendScheduleSchema),
  getMarketingStatsAutomations: oc
    .route({
      method: 'GET',
      path: '/marketing/stats/automations',
      tags: ['Marketing Campaigns Stats'],
      summary: 'Get All Automation Stats',
      description:
        '**This endpoint allows you to retrieve stats for all your Automations.**\n\nBy default, all of your Automations will be returned, but you can specify a selection by passing in a comma-separated list of Automation IDs as the value of the query string parameter `automation_ids`.\n\nResponses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.\n\nYou can retrieve a specific page of responses with the `page_token` query string parameter.',
    })
    .input(
      z.object({
        automation_ids: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).min(1).max(25),
            ),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(AutomationsResponseSchema),
  getMarketingStatsAutomationsExport: oc
    .route({
      method: 'GET',
      path: '/marketing/stats/automations/export',
      tags: ['Marketing Campaigns Stats'],
      summary: 'Export Automation Stats',
      description:
        '**This endpoint allows you to export Automation stats as CSV data**.\n\nYou can specify one Automation or many: include as many Automation IDs as you need, separating them with commas, as the value of the `ids` query string paramter.\n\nThe data is returned as plain text response but in CSV format, so your application making the call can present the information in whatever way is most appropriate, or just save the data as a `.csv` file.',
    })
    .input(
      z.object({
        ids: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).min(1).max(50),
            ),
          )
          .exactOptional(),
        timezone: z.string().default('UTC').exactOptional(),
      }),
    )
    .output(z.string().meta({ description: 'CSV data' })),
  getMarketingStatsAutomationsId: oc
    .route({
      method: 'GET',
      path: '/marketing/stats/automations/{id}',
      tags: ['Marketing Campaigns Stats'],
      summary: 'Get Automation Stats by ID',
      description:
        '**This endpoint allows you to retrieve stats for a single Automation using its ID.**\n\nMultiple Automation IDs can be retrieved using the "Get All Automation Stats" endpoint. Once you have an ID, this endpoint will return detailed stats for the single automation specified.\n\nYou may constrain the stats returned using the `start_date` and `end_date` query string parameters. You can also use the `group_by` and `aggregated_by` query string parameters to further refine the stats returned.',
    })
    .input(
      z.object({
        id: z.string(),
        group_by: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('step_id')),
            ),
          )
          .exactOptional(),
        step_ids: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        aggregated_by: z.enum(['day', 'total']).default('total').exactOptional(),
        start_date: z.iso.date().default('').exactOptional(),
        end_date: z.iso.date().default('').exactOptional(),
        timezone: z.string().default('UTC').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(AutomationsResponseSchema),
  getMarketingStatsAutomationsIdLinks: oc
    .route({
      method: 'GET',
      path: '/marketing/stats/automations/{id}/links',
      tags: ['Marketing Campaigns Stats'],
      summary: 'Get Automation Click Tracking Stats by ID',
      description:
        '**This endpoint lets you retrieve click-tracking stats for a single Automation**.\n\nThe stats returned list the URLs embedded in your Automation and the number of clicks each one received.\n\nResponses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.\n\nYou can retrieve a specific page of responses with the `page_token` query string parameter.',
    })
    .input(
      z.object({
        id: z.uuid(),
        group_by: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('step_id')),
            ),
          )
          .exactOptional(),
        step_ids: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(AutomationsLinkStatsResponseSchema),
  getMarketingStatsSinglesends: oc
    .route({
      method: 'GET',
      path: '/marketing/stats/singlesends',
      tags: ['Marketing Campaigns Stats'],
      summary: 'Get All Single Sends Stats',
      description:
        '**This endpoint allows you to retrieve stats for all your Single Sends.**\n\nBy default, all of your Single Sends will be returned, but you can specify a selection by passing in a comma-separated list of Single Send IDs as the value of the query string parameter `singlesend_ids`.\n\nResponses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.\n\nYou can retrieve a specific page of responses with the `page_token` query string parameter.',
    })
    .input(
      z.object({
        singlesend_ids: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).min(1).max(25),
            ),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(SinglesendsResponseSchema),
  getMarketingStatsSinglesendsExport: oc
    .route({
      method: 'GET',
      path: '/marketing/stats/singlesends/export',
      tags: ['Marketing Campaigns Stats'],
      summary: 'Export Single Send Stats',
      description:
        '**This endpoint allows you to export Single Send stats as .CSV data**.\n\nYou can specify one Single Send or many: include as many Single Send IDs as you need, separating them with commas, as the value of the `ids` query string paramter.\n\nThe data is returned as plain text response but in .CSV format, so your application making the call can present the information in whatever way is most appropriate, or just save the data as a .csv file.',
    })
    .input(
      z.object({
        ids: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).min(1).max(50),
            ),
          )
          .exactOptional(),
        timezone: z.string().default('UTC').exactOptional(),
      }),
    )
    .output(z.string().meta({ description: 'CSV data' })),
  getMarketingStatsSinglesendsId: oc
    .route({
      method: 'GET',
      path: '/marketing/stats/singlesends/{id}',
      tags: ['Marketing Campaigns Stats'],
      summary: 'Get Single Send Stats by ID',
      description:
        '**This endpoint allows you to retrieve stats for an individual Single Send using a Single Send ID.**\n\nMultiple Single Send IDs can be retrieved using the "Get All Single Sends Stats" endpoint. Once you have an ID, this endpoint will return detailed stats for the Single Send specified.\n\nYou may constrain the stats returned using the `start_date` and `end_date` query string parameters. You can also use the `group_by` and `aggregated_by` query string parameters to further refine the stats returned.',
    })
    .input(
      z.object({
        id: z.string(),
        aggregated_by: z.enum(['day', 'total']).default('total').exactOptional(),
        start_date: z.iso.date().default('').exactOptional(),
        end_date: z.iso.date().default('').exactOptional(),
        timezone: z.string().default('UTC').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        group_by: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['ab_variation', 'ab_phase'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(SinglesendsResponseSchema),
  getMarketingStatsSinglesendsIdLinks: oc
    .route({
      method: 'GET',
      path: '/marketing/stats/singlesends/{id}/links',
      tags: ['Marketing Campaigns Stats'],
      summary: 'Get Single Send Click Tracking Stats by ID',
      description:
        '**This endpoint lets you retrieve click-tracking stats for one Single Send**.\n\nThe stats returned list the URLs embedded in the specified Single Send and the number of clicks each one received.\n\nResponses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.\n\nYou can retrieve a specific page of responses with the `page_token` query string parameter.',
    })
    .input(
      z.object({
        id: z.string(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        group_by: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['ab_variation', 'ab_phase'])),
            ),
          )
          .exactOptional(),
        ab_variation_id: z.uuid().exactOptional(),
        ab_phase_id: z.enum(['test', 'send']).exactOptional(),
      }),
    )
    .output(SinglesendsLinkStatsResponseSchema),
  postMarketingTestSendEmail: oc
    .route({
      method: 'POST',
      path: '/marketing/test/send_email',
      tags: ['Send Test Email'],
      summary: 'Send a Test Marketing Email',
      description:
        '**This endpoint allows you to send a test marketing email to a list of email addresses**.\n\nBefore sending a marketing message, you can test it using this endpoint. You may specify up to **10 contacts** in the `emails` request body field. You must also specify a `template_id` and include either a `from_address` or `sender_id`. You can manage your templates with the [Twilio SendGrid App](https://mc.sendgrid.com/dynamic-templates) or the [Transactional Templates API](https://sendgrid.api-docs.io/v3.0/transactional-templates).\n\n> Please note that this endpoint works with Dynamic Transactional Templates only. Legacy Transactional Templates will not be delivered.\n\nFor more information about managing Dynamic Transactional Templates, see [How to Send Email with Dynamic Transactional Templates](https://sendgrid.com/docs/ui/sending-email/how-to-send-an-email-with-dynamic-transactional-templates/).\n\nYou can also test your Single Sends in the [Twilio SendGrid Marketing Campaigns UI](https://mc.sendgrid.com/single-sends).',
      successStatus: 202,
    })
    .input(
      z
        .object({
          custom_unsubscribe_url: z
            .string()
            .meta({ description: 'A custom unsubscribe URL.' })
            .exactOptional(),
          emails: z
            .array(z.email())
            .min(1)
            .max(10)
            .refine((val) => new Set(val).size === val.length)
            .meta({
              description: 'An array of email addresses you want to send the test message to.',
            }),
          from_address: z
            .email()
            .meta({
              description: 'You can either specify this address or specify a verified sender ID.',
            })
            .exactOptional(),
          sender_id: z
            .int()
            .meta({
              description:
                'This ID must belong to a verified sender. Alternatively, you may supply a `from_address` email.',
            })
            .exactOptional(),
          suppression_group_id: z.int().exactOptional(),
          template_id: z
            .uuid()
            .meta({
              description:
                'The ID of the template that you would like to use. If you use a template that contains a subject and content (either text or HTML), then those values specified at the personalizations or message level will not be used.',
            }),
          version_id_override: z
            .uuid()
            .meta({
              description:
                ' You can override the active template with an alternative template version by passing the version ID in this field. If this field is blank, the active template version will be used.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              custom_unsubscribe_url: 'https://example.com/unsubscribe',
              emails: ['janedoe@example.com', 'tiramisu@example.com', 'bundt@example.com'],
              sender_id: 6060664,
              suppression_group_id: 21865513,
              template_id: 'f8f77db8-b9fa-4b3c-9ee8-de3d582016b8',
              version_id_override: '7734f757-8eb8-4d22-b7f0-779a72f32986',
            },
          ],
        }),
    )
    .output(z.object({})),
  getMessages: oc
    .route({
      method: 'GET',
      path: '/messages',
      tags: ['Query', 'Messages'],
      summary: 'Filter all messages',
      description:
        'This is **BETA** functionality. You may not have access, and we reserve the right to change functionality without notice.\n\nFilter all messages to search your Email Activity. All queries need to be [URL encoded](https://meyerweb.com/eric/tools/dencoder/), and have this format:\n\n`query={query_type}="{query_content}"`\n\nencoded, this would look like this:\n\n`query=type%3D%22query_content%22`\n\nfor example:\n\nFilter by a specific email - `query=to_email%3D%22example%40example.com%22`\n\nFilter by subject line - `query=subject%3d%22A%20Great%20Subject%22`\n\n**Full list of basic query types and examples:**\n\n\n| **Filter query**    | **Unencoded Example** (put this one into the try it out query - it\'ll automatically encode it for you) | **Encoded Example** (use this one in your code)                        |\n|-----------------|----------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------|\n| msg_id          | msg_id=“filter0307p1las1-16816-5A023E36-1.0”                                                                               | msg_id%3D%22filter0307p1las1-16816-5A023E36-1.0%22           |\n| from_email      | from_email=“testing@sendgrid.net”                                                                                          | from_email%3D%22testing%40sendgrid.net%22                    |\n| subject         | subject="This is a subject test"                                                                                      | subject%22This%20is%20a%20subject%20test%22                  |\n| to_email        | to_email="example@example.com"                                                                                       | to_email%3D%22example%40example.com%22                       |\n| status          |                                                                                                                            | status%22processed%22                                        |\n| template_id     |                                                                                                                            |                                                                    |\n| asm_group_id    |                                                                                                                            |                                                                    |\n| api_key_id      |                                                                                                                            |                                                                    |\n| events          | status="processed"                                                                                                   | status%3D%22processed%22                                     |\n| originating_ip  |                                                                                                                            |                                                                    |\n| categories      |                                                                                                                            |                                                                    |\n| unique_args     |                                                                                                                            |                                                                    |\n| outbound_ip     |                                                                                                                            |                                                                    |\n| last_event_time | last_event_time=“2017-11-07T23:13:58Z”                                                                               | last_event_time%3D%E2%80%9C2017-11-07T23%3A13%3A58Z%E2%80%9D |\n| clicks          | clicks="0"                                                                                                           | clicks%3D%220%22                                             |\n\nFor information about building compound queries, and for the full query language functionality, see the [query language reference](https://docs.google.com/a/sendgrid.com/document/d/1fWoKTFNfg5UUsB6t9KuIcSo9CetKF_T0bGfWJ_gdPCs/edit?usp=sharing).\n\nComing soon, example compound queries: limit + to email + date',
    })
    .input(
      z.object({
        query: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        messages: z
          .array(
            z
              .intersection(
                EmailActivityResponseCommonFieldsSchema,
                z.object({
                  clicks_count: z
                    .int()
                    .meta({ description: 'The number of times links in the message were clicked.' })
                    .exactOptional(),
                  last_event_time: z
                    .int()
                    .meta({
                      description:
                        'A timestamp of the last event received for the specific message.',
                    })
                    .exactOptional(),
                  opens_count: z
                    .int()
                    .meta({ description: 'The number of times the message was opened.' })
                    .exactOptional(),
                }),
              )
              .meta({
                examples: [
                  {
                    clicks_count: 2,
                    from_email: 'from@test.com',
                    last_event_time: '2017-10-13T18:56:21Z',
                    msg_id: 'abc123',
                    opens_count: 1,
                    status: 'processed',
                    subject: 'anim Duis sint veniam',
                    to_email: 'test@test.com',
                  },
                ],
              }),
          )
          .exactOptional(),
      }),
    ),
  postMessagesDownload: oc
    .route({
      method: 'POST',
      path: '/messages/download',
      tags: ['CSV (UI only)', 'V3'],
      summary: 'Request CSV',
      description:
        'This is BETA functionality. You may not have access, and we reserve the right to change functionality without notice.\n\nThis request will kick off a backend process to generate a CSV file. Once generated, the worker will then send an email for the user download the file. The link will expire in 3 days.\n\nThe CSV fill contain the last 1 million messages. This endpoint will be rate limited to 1 request every 12 hours (rate limit may change).\n\nThis endpoint is similar to the GET Single Message endpoint - the only difference is that /download is added to indicate that this is a CSV download requests but the same query is used to determine what the CSV should contain.',
      successStatus: 202,
    })
    .input(z.object({ query: z.string().exactOptional() }))
    .output(
      z.object({
        message: z.string().exactOptional(),
        status: z.literal('pending').exactOptional(),
      }),
    ),
  getMessagesDownloadDownloadUuid: oc
    .route({
      method: 'GET',
      path: '/messages/download/{download_uuid}',
      tags: ['CSV (UI only)', 'V3'],
      summary: 'Download CSV',
      description:
        '**This endpoint will return a presigned URL that can be used to download the CSV that was requested from the "Request a CSV" endpoint.**',
    })
    .input(z.object({ download_uuid: z.uuid() }))
    .output(
      z.object({
        csv: z
          .string()
          .regex(
            /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
          )
          .min(5)
          .meta({
            description:
              'Returns the aws signed link to the csv file which mako UI should perform a get on to trigger the csv download for the user',
          }),
        presigned_url: z
          .url()
          .meta({
            description:
              'A signed link that will allow you to download the CSV file requested by the Request a CSV endpoint.',
          })
          .exactOptional(),
      }),
    ),
  getMessagesMsgId: oc
    .route({
      method: 'GET',
      path: '/messages/{msg_id}',
      tags: ['Query', 'Messages'],
      summary: 'Filter messages by message ID',
      description:
        'This is BETA functionality. You may not have access, and we reserve the right to change functionality without notice.\n\nGet all of the details about the specified message.',
    })
    .input(z.object({ msg_id: z.string() }))
    .output(
      z
        .intersection(
          EmailActivityResponseCommonFieldsSchema,
          z
            .object({
              api_key_id: z
                .string()
                .regex(/^[A-Za-z0-9]+/)
                .min(3)
                .max(50)
                .meta({
                  description:
                    'The ID of the API Key used to authenticate the sending request for the message.',
                }),
              asm_group_id: z
                .int()
                .min(1)
                .meta({ description: 'The unsubscribe group associated with this email.' }),
              categories: z
                .array(z.string())
                .meta({ description: 'Categories users associated to the message' }),
              events: z
                .array(
                  z
                    .object({
                      attempt_num: z
                        .int()
                        .min(1)
                        .max(10)
                        .meta({
                          description:
                            'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
                        })
                        .exactOptional(),
                      bounce_type: z
                        .enum(['soft', 'hard'])
                        .meta({ description: 'Use to distinguish between types of bounces' }),
                      event_name: z
                        .enum([
                          'bounced',
                          'opened',
                          'clicked',
                          'processed',
                          'dropped',
                          'delivered',
                          'deferred',
                          'spam_report',
                          'unsubscribe',
                          'group_unsubscribe',
                          'group_resubscribe',
                        ])
                        .meta({ description: 'Name of event' }),
                      http_user_agent: z
                        .string()
                        .meta({ description: 'Client recipient used to click or open message' }),
                      mx_server: z
                        .string()
                        .meta({
                          description:
                            'The MX server that received the email. For example, mx.gmail.com',
                        }),
                      processed: z
                        .string()
                        .meta({ description: 'The date when the event was processed' }),
                      reason: z
                        .string()
                        .max(1024)
                        .meta({
                          description:
                            'Explanation of what caused the message to be "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred.',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .regex(
                          /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
                        )
                        .meta({
                          description:
                            'Used with "clicked" event to indicate which url the user clicked.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      examples: [
                        {
                          bounce_type: 'blocked',
                          event_name: 'bounced',
                          http_user_agent: 'in tempor ex dolore est',
                          mx_server: 'quis proident',
                          processed: '2017-10-13T18:56:21Z',
                          reason: 'some reason',
                          url: 'http://3LX,MU}N=B8\'d,K}>bEma{l~!ad%peIF}y>qHfLPWQ$l9b\\!6.1H?$Z9H"il-_gZD>/JPYsGqH4x4_3v090TCtnFalXGFiAdooDxgrDAYNXShUywSxwYr8gKeyc/4sal4VJ3IxEWsG74V5MYQ0mz27jhy7n5DHsUtApQ6zXHS13uO5vYBlJHpJRfuT6/F5nIpkHre2w3eTtN7M6pg9V5stjnnsavKkzQxyTv15CMSDLFwR_BTZwofhWpyBU7B9ypYL79vT97N3LDZyoaM/fNsOLPIqfGBer_Mx9_StergbQYANyOmOSjR6pZof01ky/ZcNDhpu3CkSl4MTtQ3NMCX780pOKQ5SYIPigyvz9IC9WtrCNcOkTxdOPdY0_4MJU4EuTTPmGvO/14KaJCDjIjgrbIqpzuUEL5mET0t2VeVlwvtnOnlHaBE8sic20ze2E0Xt3ETqXyzVJRjLDKh/LWkW8OVp_xkLBCCW7LQngRukKcOiWjMXeCEhYI9HoZ0RsMEWZC8KzRaHc4OI0uXPD4M9pav1LGrI/_0t_RnBnfnqGKsBJr0kdQi/Y6QN_aeawIqX5hDNIU3MF/wWKVWLS0ZFbDfK6KVv5oAid83EpwKoazAMA8MTfEXvHQLO7k7XYWX1Il3eGXL6/wCA96I1SOabzJkZHo2HsFpIC/VBk52Lnpp0xtDH/OCdlQ5e4PpxXQeklp70LPOndr7QKSYEQNUc48n36ixvTjhgpgO8wHsFFYqGcuBMHg9oaCARppQomiQDWYuVPVDynJHdsM1_gWl4/NSs8Y9PL7DrQXOu0UiFRRE0TUsvgqyUgJzlGjUnRziyYeROO75D0K_3aTtbGbCmhaxecos40a1w0PDCNkFp1W/iHwY7922drhsoM6ShwqqwGpAh5HLuU6Q5gqyckeai6YN7HCh9DdHPhhJcatgtMHZDKfQUBVt9ecUlDgiCFF_OnRX/GpzttcsL8E2FoXL9_eAWvSqjodROqx7MZCA/ORdnR/IssPCYP1kTHTIL5mZxv4UGEpyNjUzt4GdSJJTm0nztltWDYX8_Ezl2JvpLVnGVTJxobb4yQIJhe3n64khbOFyFLKHWEniIolm/AxpZQYmseWlVqrIz3YXU59XaSbTTrdCHNhvwF1ogXiiggN6TZ2B3QY_mBEtAp/SD0ONPVqEUkTNAFWTgnnlv6ZIMdMbTw5uZwtFRlB7qDvQouml9kujGmRu6k7zZMTOwWowRNtpboLUcL2NzkVgK6N1Zi2vq/Nt4NJvM5_l1dpIIbwJv_CIcZQZOqPtRWULa2iVxfmJJQaqgLQPwSHQH1zuRJMhraEsPjqVQRC0pZpSt/24VBDN8y31Ye/y_ekWxMdZCvr978C/WrdcTi29kxjJLyT9BII7BsgT5vLuI2l7ntqRAhAUWMs/h9JR0i8RbX5OfB46q41/TfmSdgi97bCR2HfgflyypXwKhRfKYU2MVpu2Dd90WQUlm7hZV8dSfGusuMj/nPMpRVWcbnvlAdsehJCPbLv6n4qdLSPeoMBo32acAGgu1BwBG8JsBgbH43yYi5X7UdGRWKqm_ZbqaDEKH3ncU/uA8EOJb41VfGho4LUeOi1IeYwVAhFEyO6YbteYZecEubrNFZrWWjZUqhzouzY95TeWU8E4StCXVPKlYPiFiwUSX20kG0lVtDbAy/7u4f4x0cYlFOvI1UN1qoOExmNxnxzQQFeM5exWfW2JrRXq5e0UdAJr4q2o9Y_0WaGfhL/nP6Ei06YajDKr11dK5H0LX/9CGTC37HFZeopyopzP_7fvGFkqIRoGTS48pLaIFz3gwpQNlWXUFCsd/PnRlsqJ3SBQSgp_AQe2cP6iBNy2bJI8lkxwY5YVDDdjxusuCcafdjfs2aUa/4tr_iMnNBnd27GxjQI28_JGJlfbOaajVJOxuPMT4ELpYCfPiFjdSbJyE0/gCwtj0rgDKSLWJnOPJ5TAJ935gCqeIsBhOhfcZX413GdilBZRRYEjCVKfOuWzHZ3GW/8yjyk5e_WMNv5F6xggl07w90DBwpx/Q/iWfncqMuSfoeFeqHQkDL9F5W19j1cGuAcyfIYMAXztHXpgTKh9vZcsLYC7LcgKr4FQj3JjEvtnDG2PjcMjGF/MnbCRCz22Ho410_vE9M1Hpq0wdk_i5DbZKNoSwlPgey9URkpuX146TcDdsx_VWDenCepY5HwMr9CPOY9hzUs/c5AWeUMXk/gvsI81Jkv5rHpEnNBUZXYzfqkwQfffhmrc/StLCtzRRlja8dpsEWdkzoKR9Kdxq1qAs5f0sdrGjVRLTT_s1Q2P59zhA/QmS4bubi64cYot3gSIgdNnkjA2GjCp1ETVa548_U9B6boTKDVmaKJlVIDvqL84RC3WI7Er/8opi2lZ48W83Ur47BRh38oOnI0agrCyZz8bp1w_gfVRlSO8PS0i/l_/qxq5xpLbhPkdxVoyZVsNAZchfnmkIHyIk5IK6EUDXdMR21y6OvKW50ZbooAtk9ymynBj4dAYMsd25RV7FE1I1vRTsiDw52/.E5WC0Ymo2zn.qelSbhzr-4laArYiWP.dwJB6qm_6rs0Rm5UXYaYtUNbh76_jJp_X1xQUCDSgbr2KOkDU0"Q/-4dV"Yk3QGg[(O86=Pf"e17K4\'r{)kicofHSXcMmP@>VF^`~4j4F*L/1]tD+Lw!WI!@]*OZm6C`M$u96}*O<U;_cZ84k.|nIqpAaeiroItOenDBL',
                        },
                      ],
                    }),
                )
                .meta({ description: 'List of events related to email message' }),
              originating_ip: z
                .ipv4()
                .meta({ description: 'This is the IP of the user who sent the message.' }),
              outbound_ip: z
                .ipv4()
                .meta({ description: 'IP used to send to the remote Mail Transfer Agent.' }),
              outbound_ip_type: z
                .enum(['dedicated', 'shared'])
                .meta({ description: 'Whether or not the outbound IP is dedicated vs shared' }),
              teammate: z
                .string()
                .regex(/^$|^[A-Za-z0-9]+/)
                .min(0)
                .max(64)
                .meta({ description: "Teammate's username" }),
              template_id: z
                .string()
                .meta({
                  description:
                    'The ID associated with a Twilio SendGrid email template used to format the message.',
                }),
              unique_args: z
                .string()
                .default('Null')
                .meta({ description: 'JSON hash of key-value pairs associated with the message.' }),
            })
            .meta({
              examples: [
                {
                  api_key_id: 'sdfsdfsdf123',
                  asm_group_id: 11376349,
                  categories: ['hi', 'bye'],
                  events: [
                    {
                      event_name: 'bounced',
                      processed: 1492453589,
                      server_response: 'some error message',
                    },
                  ],
                  from_email: 'jane_doe@example.com',
                  msg_id: 'in aliquip id aliqua',
                  originating_ip: '2.3.4.5',
                  outbound_ip: '1.2.3.4',
                  outbound_ip_type: 'dedicated',
                  status: 'not delivered',
                  subject: 'est incididunt adipisicing pariatur',
                  teammate: '',
                  template_id: '123e4567-e89b-12d3-a456-426655440000',
                  to_email: 'send@test.com',
                  unique_args: "{'key': 'value'}",
                },
              ],
            }),
        )
        .meta({
          examples: [
            {
              api_key_id: 'sdfsdfsdf123',
              asm_group_id: 11376349,
              categories: ['hi', 'bye'],
              events: [
                {
                  event_name: 'bounced',
                  processed: 1492453589,
                  server_response: 'some error message',
                },
              ],
              from_email: 'test@test.com',
              msg_id: 'in aliquip id aliqua',
              originating_ip: '2.3.4.5',
              outbound_ip: '1.2.3.4',
              outbound_ip_type: 'dedicated',
              status: 'not delivered',
              subject: 'est incididunt adipisicing pariatur',
              teammate: '',
              template_id: '123e4567-e89b-12d3-a456-426655440000',
              to_email: 'send@test.com',
              unique_args: "{'key': 'value'}",
            },
          ],
        }),
    ),
  getPartnerSettings: oc
    .route({
      method: 'GET',
      path: '/partner_settings',
      tags: ['Settings - Partner'],
      summary: 'Returns a list of all partner settings.',
      description:
        '**This endpoint allows you to retrieve a list of all partner settings that you can enable.**\n\nOur partner settings allow you to integrate your SendGrid account with our partners to increase your SendGrid experience and functionality. For more information about our partners, and how you can begin integrating with them, please visit our [Partners documentation](https://sendgrid.com/docs/ui/account-and-settings/partners/).',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .array(
            z.object({
              description: z
                .string()
                .meta({ description: 'A description of this partner setting.' }),
              enabled: z
                .boolean()
                .meta({ description: 'Indicates if this partner setting has been enabled.' }),
              name: z.string().meta({ description: 'The name of the partner setting.' }),
              title: z.string().meta({ description: 'The title of the partner.' }),
            }),
          )
          .exactOptional(),
      }),
    ),
  getPartnerSettingsNewRelic: oc
    .route({
      method: 'GET',
      path: '/partner_settings/new_relic',
      tags: ['Settings - Partner'],
      summary: 'Returns all New Relic partner settings.',
      description:
        '**This endpoint allows you to retrieve your current New Relic partner settings.**\n\nOur partner settings allow you to integrate your SendGrid account with our partners to increase your SendGrid experience and functionality. For more information about our partners, and how you can begin integrating with them, please visit our [Partners documentation](https://sendgrid.com/docs/ui/account-and-settings/partners/).\n\nBy integrating with New Relic, you can send your SendGrid email statistics to your New Relic Dashboard. If you enable this setting, your stats will be sent to New Relic every 5 minutes. You will need your New Relic License Key to enable this setting. For more information, please see our [SendGrid for New Relic documentation](https://sendgrid.com/docs/ui/analytics-and-reporting/tracking-stats-using-new-relic/).',
    })
    .output(PartnerSettingsNewRelicSchema),
  patchPartnerSettingsNewRelic: oc
    .route({
      method: 'PATCH',
      path: '/partner_settings/new_relic',
      tags: ['Settings - Partner'],
      summary: 'Updates New Relic partner settings.',
      description:
        '**This endpoint allows you to update or change your New Relic partner settings.**\n\nOur partner settings allow you to integrate your SendGrid account with our partners to increase your SendGrid experience and functionality. For more information about our partners, and how you can begin integrating with them, please visit our [Partners documentation](https://sendgrid.com/docs/ui/account-and-settings/partners/).\n\nBy integrating with New Relic, you can send your SendGrid email statistics to your New Relic Dashboard. If you enable this setting, your stats will be sent to New Relic every 5 minutes. You will need your New Relic License Key to enable this setting. For more information, please see our [SendGrid for New Relic documentation](https://sendgrid.com/docs/ui/analytics-and-reporting/tracking-stats-using-new-relic/).',
    })
    .input(
      z
        .object({
          enable_subuser_statistics: z
            .boolean()
            .meta({
              description:
                'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
            })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'Indicates if this partner setting is enabled.' })
            .exactOptional(),
          license_key: z
            .string()
            .meta({ description: 'The license key for your New Relic account.' })
            .exactOptional(),
        })
        .meta({ examples: [{ enable_subuser_statistics: true, enabled: true, license_key: '' }] }),
    )
    .output(PartnerSettingsNewRelicSchema),
  getScopes: oc
    .route({
      method: 'GET',
      path: '/scopes',
      tags: ['API Key Permissions'],
      summary: 'Retrieve a list of scopes for which this user has access.',
      description:
        '**This endpoint returns a list of all scopes that this user has access to.**\n\nAPI Keys are used to authenticate with [SendGrid\'s v3 API](https://sendgrid.api-docs.io/v3.0/how-to-use-the-sendgrid-v3-api/api-authorization).\n\nAPI Keys may be assigned certain permissions, or scopes, that limit which API endpoints they are able to access.\n\nThis endpoint returns all the scopes assigned to the key you use to authenticate with it. To retrieve the scopes assigned to another key, you can pass an API key ID to the "Retrieve an existing API key" endpoint.\n\nFor a more detailed explanation of how you can use API Key permissions, please visit our [API Keys documentation](https://sendgrid.com/docs/ui/account-and-settings/api-keys/).',
    })
    .output(
      z.object({
        scopes: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The list of scopes for which this user has access.' }),
      }),
    ),
  getScopesRequests: oc
    .route({
      method: 'GET',
      path: '/scopes/requests',
      tags: ['Teammates'],
      summary: 'Retrieve access requests',
      description:
        "**This endpoint allows you to retrieve a list of all recent access requests.**\n\nThe Response Header's `link` parameter will include pagination info.",
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          email: z.string().meta({ description: "Teammate's email" }).exactOptional(),
          first_name: z.string().meta({ description: "Teammate's first name" }).exactOptional(),
          id: z.int().meta({ description: 'Request ID' }).exactOptional(),
          last_name: z.string().meta({ description: "Teammate's last name" }).exactOptional(),
          scope_group_name: z
            .string()
            .meta({
              description:
                'Name of group of scopes associated to page teammate is requesting access to',
            })
            .exactOptional(),
          username: z.string().meta({ description: "Teammate's username" }).exactOptional(),
        }),
      ),
    ),
  deleteScopesRequestsRequestId: oc
    .route({
      method: 'DELETE',
      path: '/scopes/requests/{request_id}',
      tags: ['Teammates'],
      summary: 'Deny access request',
      description:
        "**This endpoint allows you to deny an attempt to access your account.**\n\n**Note:** Only teammate admins may delete a teammate's access request.",
      successStatus: 204,
    })
    .input(z.object({ request_id: z.string() })),
  patchScopesRequestsRequestIdApprove: oc
    .route({
      method: 'PATCH',
      path: '/scopes/requests/{request_id}/approve',
      tags: ['Teammates'],
      summary: 'Approve access request',
      description:
        '**This endpoint allows you to approve an access attempt.**\n\n**Note:** Only teammate admins may approve another teammate’s access request.',
    })
    .input(z.object({ request_id: z.string() }))
    .output(
      z.object({
        scope_group_name: z
          .string()
          .meta({ description: 'name of feature teammate will be given access to' })
          .exactOptional(),
      }),
    ),
  getSenders: oc
    .route({
      method: 'GET',
      path: '/senders',
      tags: ['Sender Identities API'],
      summary: 'Get all Sender Identities',
      description:
        '**This endpoint allows you to retrieve a list of all sender identities that have been created for your account.**',
    })
    .output(z.object({ result: z.array(SenderIDSchema).exactOptional() })),
  postSenders: oc
    .route({
      method: 'POST',
      path: '/senders',
      tags: ['Sender Identities API'],
      summary: 'Create a Sender Identity',
      description:
        '**This endpoint allows you to create a new sender identity.**\n\nYou may create up to 100 unique sender identities.',
      successStatus: 201,
    })
    .input(
      z
        .intersection(
          SenderIdRequestSchema,
          z
            .looseObject({
              from: z
                .looseObject({})
                .refine((val) => ['email'].every((key) => key in val))
                .exactOptional(),
              reply_to: z
                .looseObject({})
                .refine((val) => ['email'].every((key) => key in val))
                .exactOptional(),
            })
            .refine((val) => ['nickname', 'address', 'city', 'country'].every((key) => key in val)),
        )
        .meta({
          examples: [
            {
              address: '123 Elm St.',
              address_2: 'Apt. 456',
              city: 'Denver',
              country: 'United States',
              from: { email: 'from@example.com', name: 'Example INC' },
              nickname: 'My Sender ID',
              reply_to: { email: 'replyto@example.com', name: 'Example INC' },
              state: 'Colorado',
              zip: '80202',
            },
          ],
        }),
    )
    .output(SenderIDSchema),
  getSendersSenderId: oc
    .route({
      method: 'GET',
      path: '/senders/{sender_id}',
      tags: ['Sender Identities API'],
      summary: 'View a Sender Identity',
      description: '**This endpoint allows you to retrieve a specific sender identity.**',
    })
    .input(
      z.object({
        sender_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(SenderIDSchema),
  deleteSendersSenderId: oc
    .route({
      method: 'DELETE',
      path: '/senders/{sender_id}',
      tags: ['Sender Identities API'],
      summary: 'Delete a Sender Identity',
      description: '**This endoint allows you to delete one of your sender identities.**',
      successStatus: 204,
    })
    .input(
      z.object({
        sender_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({})),
  patchSendersSenderId: oc
    .route({
      method: 'PATCH',
      path: '/senders/{sender_id}',
      tags: ['Sender Identities API'],
      summary: 'Update a Sender Identity',
      description:
        '**This endpoint allows you to update a sender identity.**\n\nUpdates to `from.email` require re-verification.\n\nPartial updates are allowed, but fields that are marked as "required" in the POST (create) endpoint must not be nil if that field is included in the PATCH request.',
    })
    .input(
      z.object({
        sender_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        address: z
          .string()
          .meta({ description: 'The physical address of the sender identity.' })
          .exactOptional(),
        address_2: z
          .string()
          .meta({ description: 'Additional sender identity address information.' })
          .exactOptional(),
        city: z.string().meta({ description: 'The city of the sender identity.' }).exactOptional(),
        country: z
          .string()
          .meta({ description: 'The country of the sender identity.' })
          .exactOptional(),
        from: z
          .object({
            email: z
              .string()
              .meta({
                description: 'The email address from which your recipient will receive emails.',
              })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'The name appended to the from email field. Typically your name or company name.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        nickname: z
          .string()
          .meta({ description: 'A nickname for the sender identity. Not used for sending.' })
          .exactOptional(),
        reply_to: z
          .object({
            email: z
              .string()
              .meta({ description: 'The email address to which your recipient will reply.' })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'The name appended to the reply to email field. Typically your name or company name.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        state: z
          .string()
          .meta({ description: 'The state of the sender identity.' })
          .exactOptional(),
        zip: z
          .string()
          .meta({ description: 'The zipcode of the sender identity.' })
          .exactOptional(),
      }),
    )
    .output(SenderIDSchema),
  postSendersSenderIdResendVerification: oc
    .route({
      method: 'POST',
      path: '/senders/{sender_id}/resend_verification',
      tags: ['Sender Identities API'],
      summary: 'Resend Sender Identity Verification',
      description: '**This enpdoint allows you to resend a sender identity verification email.**',
      successStatus: 204,
    })
    .input(
      z.object({
        sender_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({})),
  postSsoCertificates: oc
    .route({
      method: 'POST',
      path: '/sso/certificates',
      tags: ['Certificates'],
      summary: 'Create an SSO Certificate',
      description: '**This endpoint allows you to create an SSO certificate.**',
    })
    .input(
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Indicates if the certificate is enabled.' })
            .exactOptional(),
          integration_id: z
            .string()
            .meta({
              description:
                'An ID that matches a certificate to a specific IdP integration. This is the `id` returned by the "Get All SSO Integrations" endpoint.',
            }),
          public_certificate: z
            .string()
            .meta({
              description:
                'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
            }),
        })
        .meta({
          description: '',
          examples: [
            {
              enabled: false,
              integration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
              public_certificate: '<your x509 certificate>',
            },
          ],
        }),
    )
    .output(SsoCertificateBodySchema),
  getSsoCertificatesCertId: oc
    .route({
      method: 'GET',
      path: '/sso/certificates/{cert_id}',
      tags: ['Certificates'],
      summary: 'Get an SSO Certificate',
      description: '**This endpoint allows you to retrieve an individual SSO certificate.**',
    })
    .input(z.object({ cert_id: z.string() }))
    .output(SsoCertificateBodySchema),
  deleteSsoCertificatesCertId: oc
    .route({
      method: 'DELETE',
      path: '/sso/certificates/{cert_id}',
      tags: ['Certificates'],
      summary: 'Delete an SSO Certificate',
      description:
        '**This endpoint allows you to delete an SSO certificate.**\n\nYou can retrieve a certificate\'s ID from the response provided by the "Get All SSO Integrations" endpoint.',
    })
    .input(z.object({ cert_id: z.string() }))
    .output(SsoCertificateBodySchema),
  patchSsoCertificatesCertId: oc
    .route({
      method: 'PATCH',
      path: '/sso/certificates/{cert_id}',
      tags: ['Certificates'],
      summary: 'Update SSO Certificate',
      description:
        '**This endpoint allows you to update an existing certificate by ID.**\n\nYou can retrieve a certificate\'s ID from the response provided by the "Get All SSO Integrations" endpoint.',
    })
    .input(
      z.object({
        cert_id: z.string(),
        enabled: z
          .boolean()
          .meta({ description: 'Indicates whether or not the certificate is enabled.' })
          .exactOptional(),
        integration_id: z
          .string()
          .meta({ description: 'An ID that matches a certificate to a specific IdP integration.' })
          .exactOptional(),
        public_certificate: z
          .string()
          .meta({
            description:
              'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
          })
          .exactOptional(),
      }),
    ),
  getSsoIntegrations: oc
    .route({
      method: 'GET',
      path: '/sso/integrations',
      tags: ['Single Sign-On Settings'],
      summary: 'Get All SSO Integrations',
      description:
        '**This endpoint allows you to retrieve all SSO integrations tied to your Twilio SendGrid account.**\n\nThe IDs returned by this endpoint can be used by the APIs additional endpoints to modify your SSO integrations.',
    })
    .input(z.object({ si: z.stringbool().exactOptional() }))
    .output(z.array(SsoIntegrationSchema)),
  postSsoIntegrations: oc
    .route({
      method: 'POST',
      path: '/sso/integrations',
      tags: ['Single Sign-On Settings'],
      summary: 'Create an SSO Integration',
      description: '**This endpoint allows you to create an SSO integration.**',
    })
    .input(CreateIntegrationRequestSchema)
    .output(SsoIntegrationSchema),
  getSsoIntegrationsId: oc
    .route({
      method: 'GET',
      path: '/sso/integrations/{id}',
      tags: ['Single Sign-On Settings'],
      summary: 'Get an SSO Integration',
      description:
        '**This endpoint allows you to retrieve an SSO integration by ID.**\n\nYou can retrieve the IDs for your configurations from the response provided by the "Get All SSO Integrations" endpoint.',
    })
    .input(z.object({ id: z.string(), si: z.stringbool().exactOptional() }))
    .output(SsoIntegrationSchema),
  deleteSsoIntegrationsId: oc
    .route({
      method: 'DELETE',
      path: '/sso/integrations/{id}',
      tags: ['Single Sign-On Settings'],
      summary: 'Delete an SSO Integration',
      description:
        '**This endpoint allows you to delete an IdP configuration by ID.**\n\nYou can retrieve the IDs for your configurations from the response provided by the "Get All SSO Integrations" endpoint.',
      successStatus: 204,
    })
    .input(z.object({ id: z.string() })),
  patchSsoIntegrationsId: oc
    .route({
      method: 'PATCH',
      path: '/sso/integrations/{id}',
      tags: ['Single Sign-On Settings'],
      summary: 'Update an SSO Integration',
      description:
        '**This endpoint allows you to modify an exisiting SSO integration.**\n\nYou can retrieve the IDs for your configurations from the response provided by the "Get All SSO Integrations" endpoint.',
    })
    .input(
      z.object({
        id: z.string(),
        si: z.stringbool().exactOptional(),
        completed_integration: z
          .boolean()
          .meta({ description: 'Indicates if the integration is complete.' })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Indicates if the integration is enabled.' }),
        entity_id: z
          .string()
          .meta({
            description:
              'An identifier provided by your IdP to identify Twilio SendGrid in the SAML interaction. This is called the "SAML Issuer ID" in the Twilio SendGrid UI.',
          }),
        name: z
          .string()
          .meta({
            description:
              'The name of your integration. This name can be anything that makes sense for your organization (eg. Twilio SendGrid)',
          }),
        signin_url: z
          .string()
          .meta({
            description:
              'The IdP\'s SAML POST endpoint. This endpoint should receive requests and initiate an SSO login flow. This is called the "Embed Link" in the Twilio SendGrid UI.',
          }),
        signout_url: z
          .string()
          .meta({
            description:
              'This URL is relevant only for an IdP-initiated authentication flow. If a user authenticates from their IdP, this URL will return them to their IdP when logging out.',
          }),
      }),
    )
    .output(SsoIntegrationSchema),
  getSsoIntegrationsIntegrationIdCertificates: oc
    .route({
      method: 'GET',
      path: '/sso/integrations/{integration_id}/certificates',
      tags: ['Certificates'],
      summary: 'Get All SSO Certificates by Integration',
      description:
        '**This endpoint allows you to retrieve all your IdP configurations by configuration ID.**\n\nThe `integration_id` expected by this endpoint is the `id` returned in the response by the "Get All SSO Integrations" endpoint.',
    })
    .input(z.object({ integration_id: z.string() }))
    .output(z.array(SsoCertificateBodySchema)),
  postSsoTeammates: oc
    .route({
      method: 'POST',
      path: '/sso/teammates',
      tags: ['Single Sign-On Teammates'],
      summary: 'Create SSO Teammate',
      description:
        '**This endpoint allows you to create an SSO Teammate.**\n\nThe email provided for this user will also function as the Teammate’s username.',
      successStatus: 201,
    })
    .input(SsoTeammateRequestSchema)
    .output(SsoTeammateResponseSchema),
  patchSsoTeammatesUsername: oc
    .route({
      method: 'PATCH',
      path: '/sso/teammates/{username}',
      tags: ['Single Sign-On Teammates'],
      summary: 'Edit an SSO Teammate',
      description:
        '**This endpoint allows you to modify an existing SSO Teammate.**\n\nTo turn a teammate into an admin, the request body should contain the `is_admin` field set to `true`. Otherwise, set `is_admin` to false and pass in all the scopes that a teammate should have.\n\nOnly the parent user and Teammates with admin permissions can update another Teammate’s permissions. Admin users can only update permissions.',
    })
    .input(
      z.object({
        username: z.email(),
        first_name: z.string().exactOptional(),
        is_admin: z.boolean().exactOptional(),
        last_name: z.string().exactOptional(),
        scopes: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SsoTeammatesPatchResponseSchema),
  getStats: oc
    .route({
      method: 'GET',
      path: '/stats',
      tags: ['Stats'],
      summary: 'Retrieve global email statistics',
      description:
        '**This endpoint allows you to retrieve all of your global email statistics between a given date range.**\n\nParent accounts will see aggregated stats for their account and all subuser accounts. Subuser accounts will only see their own stats.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
        start_date: z.string(),
        end_date: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          date: z.string().meta({ description: 'The date the stats were gathered.' }),
          stats: z
            .array(z.object({ metrics: StatsAdvancedGlobalStatsSchema.exactOptional() }))
            .meta({ description: 'The individual email activity stats.' }),
        }),
      ),
    ),
  getSubusers: oc
    .route({
      method: 'GET',
      path: '/subusers',
      tags: ['Subusers API'],
      summary: 'List all Subusers',
      description:
        '**This endpoint allows you to retrieve a list of all of your subusers.**\n\nYou can choose to retrieve specific subusers as well as limit the results that come back from the API.',
    })
    .input(
      z.object({
        username: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SubuserSchema)),
  postSubusers: oc
    .route({
      method: 'POST',
      path: '/subusers',
      tags: ['Subusers API'],
      summary: 'Create Subuser',
      description: '**This endpoint allows you to create a new subuser.**',
    })
    .input(
      z
        .object({
          email: z.email().meta({ description: 'The email address of the subuser.' }),
          ips: z
            .array(z.ipv4())
            .meta({ description: 'The IP addresses that should be assigned to this subuser.' }),
          password: z
            .string()
            .meta({
              description: 'The password this subuser will use when logging into SendGrid.',
            }),
          username: z.string().meta({ description: 'The username for this subuser.' }),
        })
        .meta({
          examples: [
            {
              email: 'John@example.com',
              ips: ['1.1.1.1', '2.2.2.2'],
              password: 'johns_password',
              username: 'John@example.com',
            },
          ],
        }),
    )
    .output(SubuserPostSchema),
  getSubusersReputations: oc
    .route({
      method: 'GET',
      path: '/subusers/reputations',
      tags: ['Subusers API'],
      summary: 'Retrieve Subuser Reputations',
      description:
        '**This endpoint allows you to request the reputations for your subusers.**\n\nSubuser sender reputations give a good idea how well a sender is doing with regards to how recipients and recipient servers react to the mail that is being received. When a bounce, spam report, or other negative action happens on a sent email, it will affect your sender rating.',
    })
    .input(z.object({ usernames: z.string().exactOptional() }))
    .output(
      z.array(
        z.object({
          reputation: z
            .number()
            .meta({ description: 'The sender reputation this subuser has attained.' }),
          username: z.string().meta({ description: 'The subuser that has this reputation.f' }),
        }),
      ),
    ),
  getSubusersStats: oc
    .route({
      method: 'GET',
      path: '/subusers/stats',
      tags: ['Subuser Statistics'],
      summary: 'Retrieve email statistics for your subusers.',
      description:
        '**This endpoint allows you to retrieve the email statistics for the given subusers.**\n\nYou may retrieve statistics for up to 10 different subusers by including an additional _subusers_ parameter for each additional subuser.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
        subusers: z.string(),
        start_date: z.string(),
        end_date: z.string().exactOptional(),
      }),
    )
    .output(CategoryStatsSchema),
  getSubusersStatsMonthly: oc
    .route({
      method: 'GET',
      path: '/subusers/stats/monthly',
      tags: ['Subuser Statistics'],
      summary: 'Retrieve monthly stats for all subusers',
      description:
        '**This endpoint allows you to retrieve the monthly email statistics for all subusers over the given date range.**\n\nWhen using the `sort_by_metric` to sort your stats by a specific metric, you can not sort by the following metrics:\n`bounce_drops`, `deferred`, `invalid_emails`, `processed`, `spam_report_drops`, `spam_reports`, or `unsubscribe_drops`.',
    })
    .input(
      z.object({
        date: z.string(),
        subuser: z.string().exactOptional(),
        sort_by_metric: z
          .enum([
            'blocks',
            'bounces',
            'clicks',
            'delivered',
            'opens',
            'requests',
            'unique_clicks',
            'unique_opens',
            'unsubscribes',
          ])
          .default('delivered')
          .exactOptional(),
        sort_by_direction: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(5)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(SubuserStatsSchema),
  getSubusersStatsSums: oc
    .route({
      method: 'GET',
      path: '/subusers/stats/sums',
      tags: ['Subuser Statistics'],
      summary: 'Retrieve the totals for each email statistic metric for all subusers.',
      description:
        '**This endpoint allows you to retrieve the total sums of each email statistic metric for all subusers over the given date range.**',
    })
    .input(
      z.object({
        sort_by_direction: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        start_date: z.string(),
        end_date: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(5)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        aggregated_by: z.string().exactOptional(),
        sort_by_metric: z.string().default('delivered').exactOptional(),
      }),
    )
    .output(CategoryStatsSchema),
  deleteSubusersSubuserName: oc
    .route({
      method: 'DELETE',
      path: '/subusers/{subuser_name}',
      tags: ['Subusers API'],
      summary: 'Delete a subuser',
      description:
        '**This endpoint allows you to delete a subuser.**\n\nThis is a permanent action. Once deleted, a subuser cannot be retrieved.',
      successStatus: 204,
    })
    .input(z.object({ subuser_name: z.string() }))
    .output(z.object({})),
  patchSubusersSubuserName: oc
    .route({
      method: 'PATCH',
      path: '/subusers/{subuser_name}',
      tags: ['Subusers API'],
      summary: 'Enable/disable a subuser',
      description: '**This endpoint allows you to enable or disable a subuser.**',
      successStatus: 204,
    })
    .input(
      z.object({
        subuser_name: z.string(),
        disabled: z
          .boolean()
          .meta({
            description:
              'Whether or not this subuser is disabled. True means disabled, False means enabled.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  putSubusersSubuserNameIps: oc
    .route({
      method: 'PUT',
      path: '/subusers/{subuser_name}/ips',
      tags: ['Subusers API'],
      summary: 'Update IPs assigned to a subuser',
      description:
        "**This endpoint allows you update your subusers' assigned IP.**\n\nEach subuser should be assigned to an IP address from which all of this subuser's mail will be sent. Often, this is the same IP as the parent account, but each subuser can have one or more of their own IP addresses as well. \n\nMore information:\n\n* [How to request more IPs](https://sendgrid.com/docs/ui/account-and-settings/dedicated-ip-addresses/)\n* [Setup Reverse DNS](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-reverse-dns/)",
    })
    .input(z.object({ subuser_name: z.string() }))
    .output(
      z.object({
        ips: z
          .array(z.ipv4())
          .meta({ description: 'The IP addresses that are assigned to the subuser.' })
          .exactOptional(),
      }),
    ),
  getSubusersSubuserNameMonitor: oc
    .route({
      method: 'GET',
      path: '/subusers/{subuser_name}/monitor',
      tags: ['Subuser Monitor Settings'],
      summary: 'Retrieve monitor settings for a subuser',
    })
    .input(z.object({ subuser_name: z.string() }))
    .output(MonitorSchema),
  postSubusersSubuserNameMonitor: oc
    .route({
      method: 'POST',
      path: '/subusers/{subuser_name}/monitor',
      tags: ['Subuser Monitor Settings'],
      summary: 'Create monitor settings',
    })
    .input(
      z.object({
        subuser_name: z.string(),
        email: z
          .email()
          .meta({
            description: 'The email address to which Sendgrid should send emails for monitoring.',
          }),
        frequency: z
          .number()
          .meta({
            description:
              'The frequency at which to forward monitoring emails. An email will be sent when your subuser sends this many (e.g., 1,000) emails.',
          }),
      }),
    )
    .output(MonitorSchema),
  putSubusersSubuserNameMonitor: oc
    .route({
      method: 'PUT',
      path: '/subusers/{subuser_name}/monitor',
      tags: ['Subuser Monitor Settings'],
      summary: 'Update Monitor Settings for a subuser',
    })
    .input(
      z.object({
        subuser_name: z.string(),
        email: z
          .email()
          .meta({
            description: 'The email address to which Sendgrid should send emails for monitoring.',
          }),
        frequency: z
          .number()
          .meta({
            description:
              'The frequency at which to forward monitoring emails. An email will be sent when your subuser sends this many (e.g., 1,000) emails.',
          }),
      }),
    )
    .output(MonitorSchema),
  deleteSubusersSubuserNameMonitor: oc
    .route({
      method: 'DELETE',
      path: '/subusers/{subuser_name}/monitor',
      tags: ['Subuser Monitor Settings'],
      summary: 'Delete monitor settings',
      successStatus: 204,
    })
    .input(z.object({ subuser_name: z.string() }))
    .output(z.object({})),
  getSubusersSubuserNameStatsMonthly: oc
    .route({
      method: 'GET',
      path: '/subusers/{subuser_name}/stats/monthly',
      tags: ['Subuser Statistics'],
      summary: 'Retrieve the monthly email statistics for a single subuser',
      description:
        '**This endpoint allows you to retrive the monthly email statistics for a specific subuser.**\n\nWhen using the `sort_by_metric` to sort your stats by a specific metric, you can not sort by the following metrics:\n`bounce_drops`, `deferred`, `invalid_emails`, `processed`, `spam_report_drops`, `spam_reports`, or `unsubscribe_drops`.',
    })
    .input(
      z.object({
        subuser_name: z.string(),
        date: z.string(),
        sort_by_metric: z.string().default('delivered').exactOptional(),
        sort_by_direction: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(5)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(SubuserStatsSchema),
  getSuppressionBlocks: oc
    .route({
      method: 'GET',
      path: '/suppression/blocks',
      tags: ['Blocks API'],
      summary: 'Retrieve all blocks',
      description:
        '**This endpoint allows you to retrieve all email addresses that are currently on your blocks list.**',
    })
    .input(
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(BlocksResponseSchema),
  deleteSuppressionBlocks: oc
    .route({
      method: 'DELETE',
      path: '/suppression/blocks',
      tags: ['Blocks API'],
      summary: 'Delete blocks',
      description:
        '**This endpoint allows you to delete all email addresses on your blocks list.**\n\nThere are two options for deleting blocked emails: \n\n1. You can delete all blocked emails by setting `delete_all` to `true` in the request body. \n2. You can delete a selection of blocked emails by specifying the email addresses in the `emails` array of the request body.',
      successStatus: 204,
    })
    .input(
      z
        .object({
          delete_all: z
            .boolean()
            .meta({ description: 'Indicates if you want to delete all blocked email addresses.' })
            .exactOptional(),
          emails: z
            .array(z.string())
            .meta({ description: 'The specific blocked email addresses that you want to delete.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            { delete_all: false, emails: ['example1@example.com', 'example2@example.com'] },
          ],
        }),
    )
    .output(z.object({})),
  getSuppressionBlocksEmail: oc
    .route({
      method: 'GET',
      path: '/suppression/blocks/{email}',
      tags: ['Blocks API'],
      summary: 'Retrieve a specific block',
      description:
        '**This endpoint allows you to retrieve a specific email address from your blocks list.**',
    })
    .input(z.object({ email: z.email() }))
    .output(BlocksResponseSchema),
  deleteSuppressionBlocksEmail: oc
    .route({
      method: 'DELETE',
      path: '/suppression/blocks/{email}',
      tags: ['Blocks API'],
      summary: 'Delete a specific block',
      description:
        '**This endpoint allows you to delete a specific email address from your blocks list.**',
      successStatus: 204,
    })
    .input(z.object({ email: z.email() }))
    .output(z.object({})),
  getSuppressionBounces: oc
    .route({
      method: 'GET',
      path: '/suppression/bounces',
      tags: ['Bounces API'],
      summary: 'Retrieve all bounces',
      description: '**This endpoint allows you to retrieve all of your bounces.**',
    })
    .input(
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(BounceResponseSchema)),
  deleteSuppressionBounces: oc
    .route({
      method: 'DELETE',
      path: '/suppression/bounces',
      tags: ['Bounces API'],
      summary: 'Delete bounces',
      description:
        '**This endpoint allows you to delete all emails on your bounces list.**\n\nThere are two options for deleting bounced emails: \n\n1. You can delete all bounced emails by setting `delete_all` to `true` in the request body. \n2. You can delete a selection of bounced emails by specifying the email addresses in the `emails` array of the request body.',
      successStatus: 204,
    })
    .input(
      z
        .object({
          delete_all: z
            .boolean()
            .meta({
              description:
                'This parameter allows you to delete **every** email in your bounce list. This should not be used with the emails parameter.',
            })
            .exactOptional(),
          emails: z
            .array(z.string())
            .meta({
              description:
                'Delete multiple emails from your bounce list at the same time. This should not be used with the delete_all parameter.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            { delete_all: false, emails: ['example@example.com', 'example2@example.com'] },
          ],
        }),
    )
    .output(z.any().nullable()),
  getSuppressionBouncesEmail: oc
    .route({
      method: 'GET',
      path: '/suppression/bounces/{email}',
      tags: ['Bounces API'],
      summary: 'Retrieve a Bounce',
      description: '**This endpoint allows you to retrieve a specific bounce by email address.**',
    })
    .input(z.object({ email: z.string() }))
    .output(z.array(BounceResponseSchema)),
  deleteSuppressionBouncesEmail: oc
    .route({
      method: 'DELETE',
      path: '/suppression/bounces/{email}',
      tags: ['Bounces API'],
      summary: 'Delete a bounce',
      description: '**This endpoint allows you to remove an email address from your bounce list.**',
      successStatus: 204,
    })
    .input(z.object({ email: z.string(), email_address: z.email() }))
    .output(z.object({})),
  getSuppressionInvalidEmails: oc
    .route({
      method: 'GET',
      path: '/suppression/invalid_emails',
      tags: ['Invalid Emails API'],
      summary: 'Retrieve all invalid emails',
      description:
        '**This endpoint allows you to retrieve a list of all invalid email addresses.**',
    })
    .input(
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.array(InvalidEmailSchema).meta({ description: 'The list of invalid email addresses.' }),
    ),
  deleteSuppressionInvalidEmails: oc
    .route({
      method: 'DELETE',
      path: '/suppression/invalid_emails',
      tags: ['Invalid Emails API'],
      summary: 'Delete invalid emails',
      description:
        '**This endpoint allows you to remove email addresses from your invalid email address list.**\n\nThere are two options for deleting invalid email addresses: \n\n1) You can delete all invalid email addresses by setting `delete_all` to true in the request body.\n2) You can delete some invalid email addresses by specifying certain addresses in an array in the request body.',
      successStatus: 204,
    })
    .input(
      z
        .object({
          delete_all: z
            .boolean()
            .meta({
              description:
                'Indicates if you want to remove all email address from the invalid emails list.',
            })
            .exactOptional(),
          emails: z
            .array(z.email())
            .meta({ description: 'The list of specific email addresses that you want to remove.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            { delete_all: false, emails: ['example1@example.com', 'example2@example.com'] },
          ],
        }),
    )
    .output(z.object({})),
  getSuppressionInvalidEmailsEmail: oc
    .route({
      method: 'GET',
      path: '/suppression/invalid_emails/{email}',
      tags: ['Invalid Emails API'],
      summary: 'Retrieve a specific invalid email',
      description: '**This endpoint allows you to retrieve a specific invalid email addresses.**',
    })
    .input(z.object({ email: z.string() }))
    .output(
      z.array(InvalidEmailSchema).min(0).max(1).meta({ description: 'A specific invalid email.' }),
    ),
  deleteSuppressionInvalidEmailsEmail: oc
    .route({
      method: 'DELETE',
      path: '/suppression/invalid_emails/{email}',
      tags: ['Invalid Emails API'],
      summary: 'Delete a specific invalid email',
      description:
        '**This endpoint allows you to remove a specific email address from the invalid email address list.**',
      successStatus: 204,
    })
    .input(z.object({ email: z.string() }))
    .output(z.object({})),
  getSuppressionSpamReports: oc
    .route({
      method: 'GET',
      path: '/suppression/spam_reports',
      tags: ['Spam Reports API'],
      summary: 'Retrieve all spam reports',
      description: '**This endpoint allows you to retrieve all spam reports.**',
    })
    .input(
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(SpamReportsResponseSchema),
  deleteSuppressionSpamReports: oc
    .route({
      method: 'DELETE',
      path: '/suppression/spam_reports',
      tags: ['Spam Reports API'],
      summary: 'Delete spam reports',
      description:
        '**This endpoint allows you to delete your spam reports.**\n\nDeleting a spam report will remove the suppression, meaning email will once again be sent to the previously suppressed address. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.\n\nThere are two options for deleting spam reports: \n\n1. You can delete all spam reports by setting the `delete_all` field to `true` in the request body.\n2. You can delete a list of select spam reports by specifying the email addresses in the `emails` array of the request body.',
      successStatus: 204,
    })
    .input(
      z
        .object({
          delete_all: z
            .boolean()
            .meta({
              description:
                'Indicates if you want to delete all email addresses on the spam report list.',
            })
            .exactOptional(),
          emails: z
            .array(z.string())
            .meta({
              description:
                'A list of specific email addresses that you want to remove from the spam report list.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            { delete_all: false, emails: ['example1@example.com', 'example2@example.com'] },
          ],
        }),
    )
    .output(z.object({})),
  getSuppressionSpamReportsEmail: oc
    .route({
      method: 'GET',
      path: '/suppression/spam_reports/{email}',
      tags: ['Spam Reports API'],
      summary: 'Retrieve a specific spam report',
      description:
        '**This endpoint allows you to retrieve a specific spam report by email address.**',
    })
    .input(z.object({ email: z.email() }))
    .output(SpamReportsResponseSchema),
  deleteSuppressionSpamReportsEmail: oc
    .route({
      method: 'DELETE',
      path: '/suppression/spam_reports/{email}',
      tags: ['Spam Reports API'],
      summary: 'Delete a specific spam report',
      description:
        '**This endpoint allows you to delete a specific spam report by email address.**\n\nDeleting a spam report will remove the suppression, meaning email will once again be sent to the previously suppressed address. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.',
      successStatus: 204,
    })
    .input(z.object({ email: z.email() }))
    .output(z.object({})),
  getSuppressionUnsubscribes: oc
    .route({
      method: 'GET',
      path: '/suppression/unsubscribes',
      tags: ['Suppressions - Global Suppressions'],
      summary: 'Retrieve all global suppressions',
      description:
        '**This endpoint allows you to retrieve a list of all email address that are globally suppressed.**',
    })
    .input(
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          created: z
            .int()
            .meta({
              description:
                'A Unix timestamp indicating when the recipient was added to the global suppression list.',
            }),
          email: z
            .email()
            .meta({
              description: 'The email address of the recipient who is globally suppressed.',
            }),
        }),
      ),
    ),
  getTeammates: oc
    .route({
      method: 'GET',
      path: '/teammates',
      tags: ['Teammates'],
      summary: 'Retrieve all teammates',
      description:
        '**This endpoint allows you to retrieve a list of all current Teammates.**\n\nYou can limit the number of results returned using the `limit` query paramater. To return results from a specific Teammate, use the `offset` paramter. The Response Headers will include pagination info.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(500),
          )
          .default(500)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .array(
            z.object({
              address: z
                .string()
                .meta({ description: "(optional) Teammate's address" })
                .exactOptional(),
              address2: z
                .string()
                .meta({ description: "(optional) Teammate's address" })
                .exactOptional(),
              city: z.string().meta({ description: "(optional) Teammate's city" }).exactOptional(),
              country: z
                .string()
                .meta({ description: "(optional) Teammate's country" })
                .exactOptional(),
              email: z.string().meta({ description: "Teammate's email" }).exactOptional(),
              first_name: z.string().meta({ description: "Teammate's first name" }).exactOptional(),
              is_admin: z
                .boolean()
                .meta({ description: 'Set to true if teammate has admin privileges' })
                .exactOptional(),
              last_name: z.string().meta({ description: "Teammate's last name" }).exactOptional(),
              phone: z
                .string()
                .meta({ description: "(optional) Teammate's phone number" })
                .exactOptional(),
              state: z
                .string()
                .meta({ description: "(optional) Teammate's state" })
                .exactOptional(),
              user_type: z
                .enum(['admin', 'owner', 'teammate'])
                .meta({
                  description:
                    'Indicate the type of user: owner user, teammate admin user, or normal teammate',
                })
                .exactOptional(),
              username: z.string().meta({ description: "Teammate's username" }).exactOptional(),
              website: z
                .string()
                .meta({ description: "(optional) Teammate's website" })
                .exactOptional(),
              zip: z.string().meta({ description: "(optional) Teammate's zip" }).exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  postTeammates: oc
    .route({
      method: 'POST',
      path: '/teammates',
      tags: ['Teammates'],
      summary: 'Invite teammate',
      description:
        "**This endpoint allows you to invite a Teammate to your account via email.**\n\nYou can set a Teammate's initial permissions using the `scopes` array in the request body. Teammate's will receive a minimum set of scopes from Twilio SendGrid that are necessary for the Teammate to function.\n\n**Note:** A teammate invite will expire after 7 days, but you may resend the invitation at any time to reset the expiration date.",
      successStatus: 201,
    })
    .input(
      z
        .object({
          email: z
            .string()
            .regex(/^.*@.*\..*/)
            .min(5)
            .max(255)
            .meta({ description: "New teammate's email" }),
          is_admin: z
            .boolean()
            .default(false)
            .meta({ description: 'Set to true if teammate should be an admin user' }),
          scopes: z
            .array(z.string())
            .meta({
              description:
                'Set to specify list of scopes that teammate should have. Should be empty if teammate is an admin.',
            }),
        })
        .meta({
          examples: [
            {
              email: 'teammate1@example.com',
              is_admin: false,
              scopes: ['user.profile.read', 'user.profile.update'],
            },
          ],
        }),
    )
    .output(
      z.object({
        email: z.string().meta({ description: "Teammate's email address" }).exactOptional(),
        is_admin: z
          .boolean()
          .meta({ description: 'Set to true if teammate should have admin privileges' })
          .exactOptional(),
        scopes: z
          .array(z.any())
          .meta({
            description: 'Initial set of permissions to give to teammate if they accept the invite',
          })
          .exactOptional(),
        token: z.string().meta({ description: 'Token to identify invite' }).exactOptional(),
      }),
    ),
  getTeammatesPending: oc
    .route({
      method: 'GET',
      path: '/teammates/pending',
      tags: ['Teammates'],
      summary: 'Retrieve all pending teammates',
      description:
        '**This endpoint allows you to retrieve a list of all pending Teammate invitations.**\n\nEach teammate invitation is valid for 7 days. Users may resend the invitation to refresh the expiration date.',
    })
    .output(
      z.object({
        result: z
          .array(
            z.object({
              email: z
                .string()
                .meta({ description: 'Email address teammate invite will be sent to' })
                .exactOptional(),
              expiration_date: z
                .int()
                .meta({
                  description:
                    'timestamp indicates when invite will expire. Expiration is 7 days after invite creation',
                })
                .exactOptional(),
              is_admin: z
                .boolean()
                .meta({
                  description:
                    'Set to true to indicate teammate should have the same set of permissions as parent user',
                })
                .exactOptional(),
              scopes: z
                .array(z.string())
                .meta({ description: 'List of permissions to give teammate if they accept' })
                .exactOptional(),
              token: z
                .string()
                .meta({ description: 'Invitation token used to identify user' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  deleteTeammatesPendingToken: oc
    .route({
      method: 'DELETE',
      path: '/teammates/pending/{token}',
      tags: ['Teammates'],
      summary: 'Delete pending teammate',
      description: '**This endpoint allows you to delete a pending teammate invite.**',
      successStatus: 204,
    })
    .input(z.object({ token: z.string() })),
  postTeammatesPendingTokenResend: oc
    .route({
      method: 'POST',
      path: '/teammates/pending/{token}/resend',
      tags: ['Teammates'],
      summary: 'Resend teammate invite',
      description:
        '**This endpoint allows you to resend a Teammate invitation.**\n\nTeammate invitations will expire after 7 days. Resending an invitation will reset the expiration date.',
    })
    .input(z.object({ token: z.string() }))
    .output(
      z.object({
        email: z.string().meta({ description: "Teammate's email address" }).exactOptional(),
        is_admin: z
          .boolean()
          .meta({ description: 'Set to true if teammate should have admin privileges' })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .meta({
            description: 'Initial set of permissions to give to teammate if they accept the invite',
          })
          .exactOptional(),
        token: z.string().meta({ description: 'ID to identify invite' }).exactOptional(),
      }),
    ),
  getTeammatesUsername: oc
    .route({
      method: 'GET',
      path: '/teammates/{username}',
      tags: ['Teammates'],
      summary: 'Retrieve specific teammate',
      description:
        '**This endpoint allows you to retrieve a specific Teammate by username.**\n\nYou can retrieve the username\'s for each of your Teammates using the "Retrieve all Teammates" endpoint.',
    })
    .input(z.object({ username: z.string() }))
    .output(
      z.object({
        address: z.string().meta({ description: "(optional) Teammate's address" }).exactOptional(),
        address2: z.string().meta({ description: "(optional) Teammate's address" }).exactOptional(),
        city: z.string().meta({ description: "(optional) Teammate's city" }).exactOptional(),
        country: z.string().meta({ description: "(optional) Teammate's country" }).exactOptional(),
        email: z.string().meta({ description: "Teammate's email" }).exactOptional(),
        first_name: z.string().meta({ description: "Teammate's first name" }).exactOptional(),
        is_admin: z
          .boolean()
          .meta({ description: 'Set to true if teammate has admin privileges' })
          .exactOptional(),
        last_name: z.string().meta({ description: "Teammate's last name" }).exactOptional(),
        phone: z
          .string()
          .meta({ description: "(optional) Teammate's phone number" })
          .exactOptional(),
        scopes: z
          .array(z.any())
          .meta({ description: 'Scopes associated to teammate' })
          .exactOptional(),
        state: z.string().meta({ description: "(optional) Teammate's state" }).exactOptional(),
        user_type: z
          .enum(['admin', 'owner', 'teammate'])
          .meta({
            description:
              'Indicate the type of user: account owner, teammate admin user, or normal teammate',
          })
          .exactOptional(),
        username: z.string().meta({ description: "Teammate's username" }).exactOptional(),
        website: z.string().meta({ description: "(optional) Teammate's website" }).exactOptional(),
        zip: z.string().meta({ description: "(optional) Teammate's zip" }).exactOptional(),
      }),
    ),
  deleteTeammatesUsername: oc
    .route({
      method: 'DELETE',
      path: '/teammates/{username}',
      tags: ['Teammates'],
      summary: 'Delete teammate',
      description:
        '**This endpoint allows you to delete a teammate.**\n\n**Only the parent user or an admin teammate can delete another teammate.**',
      successStatus: 204,
    })
    .input(z.object({ username: z.string() }))
    .output(
      z.object({
        errors: z
          .array(
            z.object({ field: z.string().exactOptional(), message: z.string().exactOptional() }),
          )
          .exactOptional(),
      }),
    ),
  patchTeammatesUsername: oc
    .route({
      method: 'PATCH',
      path: '/teammates/{username}',
      tags: ['Teammates'],
      summary: "Update teammate's permissions",
      description:
        '**This endpoint allows you to update a teammate’s permissions.**\n\nTo turn a teammate into an admin, the request body should contain an `is_admin` set to `true`. Otherwise, set `is_admin` to `false` and pass in all the scopes that a teammate should have.\n\n**Only the parent user or other admin teammates can update another teammate’s permissions.**\n\n**Admin users can only update permissions.**',
    })
    .input(
      z.object({
        username: z.string(),
        is_admin: z
          .boolean()
          .meta({
            description:
              'Set to True if this teammate should be promoted to an admin user. If True, scopes should be an empty array.',
          }),
        scopes: z
          .array(z.string())
          .meta({
            description:
              'Provide list of scopes that should be given to teammate. If specifying list of scopes, is_admin should be set to False.',
          }),
      }),
    )
    .output(
      z.object({
        address: z.string().meta({ description: "(optional) Teammate's address" }).exactOptional(),
        address2: z.string().meta({ description: "(optional) Teammate's address" }).exactOptional(),
        city: z.string().meta({ description: "(optional) Teammate's city" }).exactOptional(),
        country: z.string().meta({ description: "(optional) Teammate's country" }).exactOptional(),
        email: z.string().meta({ description: "Teammate's email address" }).exactOptional(),
        first_name: z.string().meta({ description: "Teammate's first name" }).exactOptional(),
        is_admin: z
          .boolean()
          .meta({ description: 'Set to true if teammate has admin priveleges' })
          .exactOptional(),
        last_name: z.string().meta({ description: "Teammate's last name" }).exactOptional(),
        phone: z
          .string()
          .meta({ description: "(optional) Teammate's phone number" })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .meta({ description: 'Scopes given to teammate' })
          .exactOptional(),
        state: z.string().meta({ description: "(optional) Teammate's state" }).exactOptional(),
        user_type: z
          .enum(['admin', 'owner', 'teammate'])
          .meta({
            description:
              'Indicate the type of user: owner user, teammate admin user, or normal teammate',
          })
          .exactOptional(),
        username: z.string().meta({ description: "Teammate's username" }).exactOptional(),
        website: z.string().meta({ description: "(optional) Teammate's website" }).exactOptional(),
        zip: z.string().meta({ description: "(optional) Teammate's zip" }).exactOptional(),
      }),
    ),
  getTemplates: oc
    .route({
      method: 'GET',
      path: '/templates',
      tags: ['Transactional Templates'],
      summary: 'Retrieve paged transactional templates.',
      description: '**This endpoint allows you to retrieve all transactional templates.**',
    })
    .input(
      z.object({
        generations: z
          .enum(['legacy', 'dynamic', 'legacy,dynamic'])
          .default('legacy')
          .exactOptional(),
        page_size: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(200),
        ),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        _metadata: MetadataSchema.exactOptional(),
        result: z
          .array(TransactionalTemplatesTemplateLeanSchema)
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
  postTemplates: oc
    .route({
      method: 'POST',
      path: '/templates',
      tags: ['Transactional Templates'],
      summary: 'Create a transactional template.',
      description: '**This endpoint allows you to create a transactional template.**',
      successStatus: 201,
    })
    .input(
      z
        .object({
          generation: z
            .enum(['legacy', 'dynamic'])
            .default('legacy')
            .meta({ description: 'Defines whether the template supports dynamic replacement.' })
            .exactOptional(),
          name: z
            .string()
            .max(100)
            .meta({ description: 'The name for the new transactional template.' }),
        })
        .meta({ examples: [{ generation: 'dynamic', name: 'example_name' }] }),
    )
    .output(TransactionalTemplateSchema),
  getTemplatesTemplateId: oc
    .route({
      method: 'GET',
      path: '/templates/{template_id}',
      tags: ['Transactional Templates'],
      summary: 'Retrieve a single transactional template.',
      description: '**This endpoint allows you to retrieve a single transactional template.**',
    })
    .input(z.object({ template_id: z.string() }))
    .output(TransactionalTemplateSchema),
  postTemplatesTemplateId: oc
    .route({
      method: 'POST',
      path: '/templates/{template_id}',
      tags: ['Transactional Templates'],
      summary: 'Duplicate a transactional template.',
      description: '**This endpoint allows you to duplicate a transactional template.**',
      successStatus: 201,
    })
    .input(
      z.object({
        template_id: z.string(),
        name: z
          .string()
          .max(100)
          .meta({ description: 'The name for the new transactional template.' })
          .exactOptional(),
      }),
    )
    .output(TransactionalTemplateSchema),
  deleteTemplatesTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/templates/{template_id}',
      tags: ['Transactional Templates'],
      summary: 'Delete a template.',
      description: '**This endpoint allows you to delete a transactional template.**',
      successStatus: 204,
    })
    .input(z.object({ template_id: z.string() }))
    .output(z.object({})),
  patchTemplatesTemplateId: oc
    .route({
      method: 'PATCH',
      path: '/templates/{template_id}',
      tags: ['Transactional Templates'],
      summary: 'Edit a transactional template.',
      description:
        '**This endpoint allows you to edit the name of a transactional template.**\n\nTo edit the template itself, [create a new transactional template version](https://sendgrid.api-docs.io/v3.0/transactional-templates-versions/create-a-new-transactional-template-version).',
    })
    .input(
      z.object({
        template_id: z.string(),
        name: z
          .string()
          .max(100)
          .meta({ description: 'The name of the transactional template.' })
          .exactOptional(),
      }),
    )
    .output(TransactionalTemplateSchema),
  postTemplatesTemplateIdVersions: oc
    .route({
      method: 'POST',
      path: '/templates/{template_id}/versions',
      tags: ['Transactional Templates Versions'],
      summary: 'Create a new transactional template version.',
      description: '**This endpoint allows you to create a new version of a template.**',
      successStatus: 201,
    })
    .input(
      z.object({
        template_id: z.uuid(),
        active: z
          .union([z.literal(0), z.literal(1)])
          .meta({
            description:
              'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
          })
          .exactOptional(),
        editor: z
          .enum(['code', 'design'])
          .meta({ description: 'The editor used in the UI.' })
          .exactOptional(),
        generate_plain_content: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
          })
          .exactOptional(),
        html_content: z
          .string()
          .max(1048576)
          .meta({
            description: 'The HTML content of the version. Maximum of 1048576 bytes allowed.',
          })
          .exactOptional(),
        name: z
          .string()
          .max(100)
          .meta({ description: 'Name of the transactional template version.' }),
        plain_content: z
          .string()
          .max(1048576)
          .default('<generated from html_content if left empty>')
          .meta({
            description:
              'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
          })
          .exactOptional(),
        subject: z
          .string()
          .max(255)
          .meta({ description: 'Subject of the new transactional template version.' }),
        test_data: z
          .string()
          .meta({
            description:
              'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
          })
          .exactOptional(),
      }),
    )
    .output(TransactionalTemplateVersionOutputSchema),
  getTemplatesTemplateIdVersionsVersionId: oc
    .route({
      method: 'GET',
      path: '/templates/{template_id}/versions/{version_id}',
      tags: ['Transactional Templates Versions'],
      summary: 'Retrieve a specific transactional template version.',
      description: '**This endpoint allows you to retrieve a specific version of a template.**',
    })
    .input(z.object({ template_id: z.uuid(), version_id: z.uuid() }))
    .output(TransactionalTemplateVersionOutputSchema),
  deleteTemplatesTemplateIdVersionsVersionId: oc
    .route({
      method: 'DELETE',
      path: '/templates/{template_id}/versions/{version_id}',
      tags: ['Transactional Templates Versions'],
      summary: 'Delete a transactional template version.',
      description: '**This endpoint allows you to delete a transactional template version.**',
      successStatus: 204,
    })
    .input(z.object({ template_id: z.uuid(), version_id: z.uuid() })),
  patchTemplatesTemplateIdVersionsVersionId: oc
    .route({
      method: 'PATCH',
      path: '/templates/{template_id}/versions/{version_id}',
      tags: ['Transactional Templates Versions'],
      summary: 'Edit a transactional template version.',
      description: '**This endpoint allows you to edit the content of your template version.**',
    })
    .input(
      z.object({
        template_id: z.uuid(),
        version_id: z.uuid(),
        active: z
          .union([z.literal(0), z.literal(1)])
          .meta({
            description:
              'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
          })
          .exactOptional(),
        editor: z
          .enum(['code', 'design'])
          .meta({ description: 'The editor used in the UI.' })
          .exactOptional(),
        generate_plain_content: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
          })
          .exactOptional(),
        html_content: z
          .string()
          .max(1048576)
          .meta({
            description: 'The HTML content of the version. Maximum of 1048576 bytes allowed.',
          })
          .exactOptional(),
        name: z
          .string()
          .max(100)
          .meta({ description: 'Name of the transactional template version.' }),
        plain_content: z
          .string()
          .max(1048576)
          .default('<generated from html_content if left empty>')
          .meta({
            description:
              'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
          })
          .exactOptional(),
        subject: z
          .string()
          .max(255)
          .meta({ description: 'Subject of the new transactional template version.' }),
        test_data: z
          .string()
          .meta({
            description:
              'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
          })
          .exactOptional(),
      }),
    )
    .output(TransactionalTemplateVersionOutputSchema),
  postTemplatesTemplateIdVersionsVersionIdActivate: oc
    .route({
      method: 'POST',
      path: '/templates/{template_id}/versions/{version_id}/activate',
      tags: ['Transactional Templates Versions'],
      summary: 'Activate a transactional template version.',
      description: '**This endpoint allows you to activate a version of one of your templates.**',
    })
    .input(z.object({ template_id: z.uuid(), version_id: z.uuid() }))
    .output(TransactionalTemplateVersionOutputSchema),
  getTrackingSettings: oc
    .route({
      method: 'GET',
      path: '/tracking_settings',
      tags: ['Settings - Tracking'],
      summary: 'Retrieve Tracking Settings',
      description:
        '**This endpoint allows you to retrieve a list of all tracking settings on your account.**',
    })
    .output(
      z.object({
        result: z
          .array(
            z.object({
              description: z
                .string()
                .meta({ description: 'A description about the event that is being tracked.' })
                .exactOptional(),
              enabled: z
                .boolean()
                .meta({ description: 'Indicates if this tracking setting is currently enabled.' })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the event being tracked.' })
                .exactOptional(),
              title: z
                .string()
                .meta({ description: 'The title of the tracking setting.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The list of all tracking settings.' })
          .exactOptional(),
      }),
    ),
  getTrackingSettingsClick: oc
    .route({
      method: 'GET',
      path: '/tracking_settings/click',
      tags: ['Settings - Tracking'],
      summary: 'Retrieve Click Track Settings',
      description:
        '**This endpoint allows you to retrieve your current click tracking setting.**\n\nClick Tracking overrides all the links and URLs in your emails and points them to either SendGrid’s servers or the domain with which you branded your link. When a customer clicks a link, SendGrid tracks those [clicks](https://sendgrid.com/docs/glossary/clicks/).\n\nClick tracking helps you understand how users are engaging with your communications. SendGrid can track up to 1000 links per email',
    })
    .output(ClickTrackingSchema),
  patchTrackingSettingsClick: oc
    .route({
      method: 'PATCH',
      path: '/tracking_settings/click',
      tags: ['Settings - Tracking'],
      summary: 'Update Click Tracking Settings',
      description:
        '**This endpoint allows you to enable or disable your current click tracking setting.**\n\nClick Tracking overrides all the links and URLs in your emails and points them to either SendGrid’s servers or the domain with which you branded your link. When a customer clicks a link, SendGrid tracks those [clicks](https://sendgrid.com/docs/glossary/clicks/).\n\nClick tracking helps you understand how users are engaging with your communications. SendGrid can track up to 1000 links per email',
    })
    .input(
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'The setting you want to use for click tracking.' })
            .exactOptional(),
        })
        .meta({ examples: [{ enabled: true }] }),
    )
    .output(ClickTrackingSchema),
  getTrackingSettingsGoogleAnalytics: oc
    .route({
      method: 'GET',
      path: '/tracking_settings/google_analytics',
      tags: ['Settings - Tracking'],
      summary: 'Retrieve Google Analytics Settings',
      description:
        '**This endpoint allows you to retrieve your current setting for Google Analytics.**\n\n\nGoogle Analytics helps you understand how users got to your site and what they\'re doing there. For more information about using Google Analytics, please refer to [Google’s URL Builder](https://support.google.com/analytics/answer/1033867?hl=en) and their article on ["Best Practices for Campaign Building"](https://support.google.com/analytics/answer/1037445).\n\nWe default the settings to Google’s recommendations. For more information, see [Google Analytics Demystified](https://sendgrid.com/docs/ui/analytics-and-reporting/google-analytics/).',
    })
    .output(GoogleAnalyticsSettingsSchema),
  patchTrackingSettingsGoogleAnalytics: oc
    .route({
      method: 'PATCH',
      path: '/tracking_settings/google_analytics',
      tags: ['Settings - Tracking'],
      summary: 'Update Google Analytics Settings',
      description:
        '**This endpoint allows you to update your current setting for Google Analytics.**\n\nGoogle Analytics helps you understand how users got to your site and what they\'re doing there. For more information about using Google Analytics, please refer to [Google’s URL Builder](https://support.google.com/analytics/answer/1033867?hl=en) and their article on ["Best Practices for Campaign Building"](https://support.google.com/analytics/answer/1037445).\n\nWe default the settings to Google’s recommendations. For more information, see [Google Analytics Demystified](https://sendgrid.com/docs/ui/analytics-and-reporting/google-analytics/).',
    })
    .input(GoogleAnalyticsSettingsSchema)
    .output(GoogleAnalyticsSettingsSchema),
  getTrackingSettingsOpen: oc
    .route({
      method: 'GET',
      path: '/tracking_settings/open',
      tags: ['Settings - Tracking'],
      summary: 'Get Open Tracking Settings',
      description:
        '**This endpoint allows you to retrieve your current settings for open tracking.**\n\nOpen Tracking adds an invisible image at the end of the email which can track email opens.\n\nIf the email recipient has images enabled on their email client, a request to SendGrid’s server for the invisible image is executed and an open event is logged.\n\nThese events are logged in the Statistics portal, Email Activity interface, and are reported by the Event Webhook.',
    })
    .output(
      z.object({
        enabled: z.boolean().meta({ description: 'Indicates if open tracking is enabled.' }),
      }),
    ),
  patchTrackingSettingsOpen: oc
    .route({
      method: 'PATCH',
      path: '/tracking_settings/open',
      tags: ['Settings - Tracking'],
      summary: 'Update Open Tracking Settings',
      description:
        '**This endpoint allows you to update your current settings for open tracking.**\n\nOpen Tracking adds an invisible image at the end of the email which can track email opens.\n\nIf the email recipient has images enabled on their email client, a request to SendGrid’s server for the invisible image is executed and an open event is logged.\n\nThese events are logged in the Statistics portal, Email Activity interface, and are reported by the Event Webhook.',
    })
    .input(
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'The new status that you want to set for open tracking.' })
            .exactOptional(),
        })
        .meta({ examples: [{ enabled: true }] }),
    )
    .output(
      z.object({
        enabled: z.boolean().meta({ description: 'Indicates if open tracking is enabled.' }),
      }),
    ),
  getTrackingSettingsSubscription: oc
    .route({
      method: 'GET',
      path: '/tracking_settings/subscription',
      tags: ['Settings - Tracking'],
      summary: 'Retrieve Subscription Tracking Settings',
      description:
        '**This endpoint allows you to retrieve your current settings for subscription tracking.**\n\nSubscription tracking adds links to the bottom of your emails that allows your recipients to subscribe to, or unsubscribe from, your emails.',
    })
    .output(SubscriptionTrackingSettingsSchema),
  patchTrackingSettingsSubscription: oc
    .route({
      method: 'PATCH',
      path: '/tracking_settings/subscription',
      tags: ['Settings - Tracking'],
      summary: 'Update Subscription Tracking Settings',
      description:
        '**This endpoint allows you to update your current settings for subscription tracking.**\n\nSubscription tracking adds links to the bottom of your emails that allows your recipients to subscribe to, or unsubscribe from, your emails.',
    })
    .input(SubscriptionTrackingSettingsSchema)
    .output(SubscriptionTrackingSettingsSchema),
  getUserAccount: oc
    .route({
      method: 'GET',
      path: '/user/account',
      tags: ['Users API'],
      summary: "Get a user's account information.",
      description:
        "**This endpoint allows you to retrieve your user account details.**\n\nYour user's account information includes the user's account type and reputation.",
    })
    .output(
      z.object({
        reputation: z.number().meta({ description: 'The sender reputation for this user.' }),
        type: z.enum(['free', 'paid']).meta({ description: 'The type of account for this user.' }),
      }),
    ),
  getUserCredits: oc
    .route({
      method: 'GET',
      path: '/user/credits',
      tags: ['Users API'],
      summary: 'Retrieve your credit balance',
      description:
        '**This endpoint allows you to retrieve the current credit balance for your account.**\n\nEach account has a credit balance, which is a base number of emails it can send before receiving per-email charges. For more information about credits and billing, see [Billing and Plan details information](https://sendgrid.com/docs/ui/account-and-settings/billing/).',
    })
    .output(
      z.object({
        last_reset: z
          .string()
          .meta({ description: 'The date that your credit balance was last reset.' }),
        next_reset: z
          .string()
          .meta({ description: 'The next date that your credit balance will be reset.' }),
        overage: z.int().meta({ description: 'The number of overdrawn credits for your account.' }),
        remain: z
          .int()
          .meta({ description: 'The remaining number of credits available on your account.' }),
        reset_frequency: z
          .string()
          .meta({ description: 'The frequency at which your credit balance will be reset.' }),
        total: z
          .int()
          .meta({ description: 'The total number of credits assigned to your account.' }),
        used: z.int().meta({ description: 'The number of credits that you have used.' }),
      }),
    ),
  getUserEmail: oc
    .route({
      method: 'GET',
      path: '/user/email',
      tags: ['Users API'],
      summary: 'Retrieve your account email address',
      description:
        '**This endpoint allows you to retrieve the email address currently on file for your account.**',
    })
    .output(
      z.object({
        email: z
          .email()
          .meta({ description: 'The email address currently on file for your account.' }),
      }),
    ),
  putUserEmail: oc
    .route({
      method: 'PUT',
      path: '/user/email',
      tags: ['Users API'],
      summary: 'Update your account email address',
      description:
        '**This endpoint allows you to update the email address currently on file for your account.**',
    })
    .input(
      z
        .object({
          email: z
            .string()
            .meta({
              description: 'The new email address that you would like to use for your account.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ email: 'example@example.com' }] }),
    )
    .output(
      z.object({
        email: z
          .email()
          .meta({ description: 'The current email address on file for your account.' }),
      }),
    ),
  putUserPassword: oc
    .route({
      method: 'PUT',
      path: '/user/password',
      tags: ['Users API'],
      summary: 'Update your password',
      description: '**This endpoint allows you to update your password.**',
    })
    .input(
      z
        .object({
          new_password: z
            .string()
            .meta({ description: 'The new password you would like to use for your account.' }),
          old_password: z.string().meta({ description: 'The old password for your account.' }),
        })
        .meta({ examples: [{ new_password: 'new_password', old_password: 'old_password' }] }),
    )
    .output(z.object({})),
  getUserProfile: oc
    .route({
      method: 'GET',
      path: '/user/profile',
      tags: ['Users API'],
      summary: "Get a user's profile",
    })
    .output(
      z.object({
        address: z.string().meta({ description: "The user's address." }),
        address2: z
          .string()
          .meta({ description: "The second line of the user's address." })
          .exactOptional(),
        city: z.string().meta({ description: "The user's city." }),
        company: z.string().meta({ description: "The name of the user's company." }),
        country: z.string().meta({ description: "The user's country." }),
        first_name: z.string().meta({ description: "The user's first name." }),
        last_name: z.string().meta({ description: "The user's last name." }),
        phone: z.string().meta({ description: "The user's phone number." }),
        state: z.string().meta({ description: "The user's state." }),
        website: z.string().meta({ description: "The user's website URL." }),
        zip: z.string().meta({ description: "The user's zip code." }),
      }),
    ),
  patchUserProfile: oc
    .route({
      method: 'PATCH',
      path: '/user/profile',
      tags: ['Users API'],
      summary: "Update a user's profile",
      description:
        '**This endpoint allows you to update your current profile details.**\n\nAny one or more of the parameters can be updated via the PATCH `/user/profile` endpoint. You must include at least one when you PATCH.',
    })
    .input(UserProfileSchema)
    .output(UserProfileSchema),
  getUserScheduledSends: oc
    .route({
      method: 'GET',
      path: '/user/scheduled_sends',
      tags: ['Cancel Scheduled Sends'],
      summary: 'Retrieve all scheduled sends',
      description:
        '**This endpoint allows you to retrieve all cancelled and paused scheduled send information.**\n\nThis endpoint will return only the scheduled sends that are associated with a `batch_id`. If you have scheduled a send using the `/mail/send` endpoint and the `send_at` field but no `batch_id`, the send will be scheduled for delivery; however, it will not be returned by this endpoint. For this reason, you should assign a `batch_id` to any scheduled send you may need to pause or cancel in the future.',
    })
    .output(z.array(UserScheduledSendStatusSchema)),
  postUserScheduledSends: oc
    .route({
      method: 'POST',
      path: '/user/scheduled_sends',
      tags: ['Cancel Scheduled Sends'],
      summary: 'Cancel or pause a scheduled send',
      description:
        '**This endpoint allows you to cancel or pause a scheduled send associated with a `batch_id`.**\n\nPassing this endpoint a `batch_id` and status will cancel or pause the scheduled send.\n\nOnce a scheduled send is set to `pause` or `cancel` you must use the "Update a scheduled send" endpoint to change its status or the "Delete a cancellation or pause from a scheduled send" endpoint to remove the status. Passing a status change to a scheduled send that has already been paused or cancelled will result in a `400` level status code.\n\nIf the maximum number of cancellations/pauses are added to a send, a `400` level status code will be returned.',
      successStatus: 201,
    })
    .input(
      z
        .object({
          batch_id: z
            .string()
            .regex(/^[a-zA-Z0-9]/)
            .meta({
              description: 'The batch ID is the identifier that your scheduled mail sends share.',
            }),
          status: z
            .enum(['pause', 'cancel'])
            .default('pause')
            .meta({
              description:
                'The status of the send you would like to implement. This can be pause or cancel. To delete a pause or cancel status see DELETE /v3/user/scheduled_sends/{batch_id}',
            }),
        })
        .meta({ examples: [{ batch_id: 'YOUR_BATCH_ID', status: 'pause' }] }),
    )
    .output(UserScheduledSendStatusSchema),
  getUserScheduledSendsBatchId: oc
    .route({
      method: 'GET',
      path: '/user/scheduled_sends/{batch_id}',
      tags: ['Cancel Scheduled Sends'],
      summary: 'Retrieve scheduled send',
      description:
        '**This endpoint allows you to retrieve the cancel/paused scheduled send information for a specific `batch_id`.**',
    })
    .input(z.object({ batch_id: z.string() }))
    .output(z.array(UserScheduledSendStatusSchema)),
  deleteUserScheduledSendsBatchId: oc
    .route({
      method: 'DELETE',
      path: '/user/scheduled_sends/{batch_id}',
      tags: ['Cancel Scheduled Sends'],
      summary: 'Delete a cancellation or pause from a scheduled send',
      description:
        '**This endpoint allows you to delete the cancellation/pause of a scheduled send.**\n\nScheduled sends cancelled less than 10 minutes before the scheduled time are not guaranteed to be cancelled.',
      successStatus: 204,
    })
    .input(z.object({ batch_id: z.string() })),
  patchUserScheduledSendsBatchId: oc
    .route({
      method: 'PATCH',
      path: '/user/scheduled_sends/{batch_id}',
      tags: ['Cancel Scheduled Sends'],
      summary: 'Update a scheduled send',
      description:
        '**This endpoint allows you to update the status of a scheduled send for the given `batch_id`.**\n\nIf you have already set a `cancel` or `pause` status on a scheduled send using the "Cancel or pause a scheduled send" endpoint, you can update it\'s status using this endpoint. Attempting to update a status once it has been set with the "Cancel or pause a scheduled send" endpoint will result in a `400` error.',
      successStatus: 204,
    })
    .input(
      z.object({
        batch_id: z.string(),
        status: z
          .enum(['cancel', 'pause'])
          .meta({ description: 'The status you would like the scheduled send to have.' }),
      }),
    )
    .output(z.any().nullable()),
  getUserSettingsEnforcedTls: oc
    .route({
      method: 'GET',
      path: '/user/settings/enforced_tls',
      tags: ['Settings - Enforced TLS'],
      summary: 'Retrieve current Enforced TLS settings.',
      description:
        '**This endpoint allows you to retrieve your current Enforced TLS settings.**\n\nThe Enforced TLS settings specify whether or not the recipient is required to support TLS or have a valid certificate.\n\nIf either `require_tls` or `require_valid_cert` is set to `true`, the recipient must support TLS 1.1 or higher or have a valid certificate. If these conditions are not met, Twilio SendGrid will drop the message and send a block event with “TLS required but not supported” as the description.',
    })
    .output(EnforcedTlsRequestResponseSchema),
  patchUserSettingsEnforcedTls: oc
    .route({
      method: 'PATCH',
      path: '/user/settings/enforced_tls',
      tags: ['Settings - Enforced TLS'],
      summary: 'Update Enforced TLS settings',
      description:
        '**This endpoint allows you to update your Enforced TLS settings.**\n\nTo require TLS from recipients, set `require_tls` to `true`. If either `require_tls` or `require_valid_cert` is set to `true`, the recipient must support TLS 1.1 or higher or have a valid certificate. If these conditions are not met, Twilio SendGrid will drop the message and send a block event with “TLS required but not supported” as the description.\n\n> Twilio SendGrid supports TLS 1.1 and higher and does not support older versions of TLS due to security vulnerabilities.',
    })
    .input(EnforcedTlsRequestResponseSchema)
    .output(EnforcedTlsRequestResponseSchema),
  getUserUsername: oc
    .route({
      method: 'GET',
      path: '/user/username',
      tags: ['Users API'],
      summary: 'Retrieve your username',
      description: '**This endpoint allows you to retrieve your current account username.**',
    })
    .output(
      z.object({
        user_id: z.int().meta({ description: 'The user ID for your account.' }),
        username: z.string().meta({ description: 'Your account username.' }),
      }),
    ),
  putUserUsername: oc
    .route({
      method: 'PUT',
      path: '/user/username',
      tags: ['Users API'],
      summary: 'Update your username',
      description: '**This endpoint allows you to update the username for your account.**',
    })
    .input(
      z
        .object({
          username: z
            .string()
            .meta({ description: 'The new username you would like to use for your account.' })
            .exactOptional(),
        })
        .meta({ examples: [{ username: 'test_username' }] }),
    )
    .output(
      z.object({
        username: z
          .string()
          .meta({ description: 'The current username on file for your account.' }),
      }),
    ),
  getUserWebhooksEventSettings: oc
    .route({
      method: 'GET',
      path: '/user/webhooks/event/settings',
      tags: ['Webhooks'],
      summary: 'Retrieve Event Webhook settings',
      description:
        '**This endpoint allows you to retrieve your current event webhook settings.**\n\nIf an event type is marked as `true`, then the event webhook will include information about that event.\n\nSendGrid’s Event Webhook will notify a URL of your choice via HTTP POST with information about events that occur as SendGrid processes your email.\n\nCommon uses of this data are to remove unsubscribes, react to spam reports, determine unengaged recipients, identify bounced email addresses, or create advanced analytics of your email program.',
    })
    .output(EventWebhookResponseSchema),
  patchUserWebhooksEventSettings: oc
    .route({
      method: 'PATCH',
      path: '/user/webhooks/event/settings',
      tags: ['Webhooks'],
      summary: 'Update Event Notification Settings',
      description:
        '**This endpoint allows you to update your current event webhook settings.**\n\nIf an event type is marked as `true`, then the event webhook will include information about that event.\n\nSendGrid’s Event Webhook will notify a URL of your choice via HTTP POST with information about events that occur as SendGrid processes your email.\n\nCommon uses of this data are to remove unsubscribes, react to spam reports, determine unengaged recipients, identify bounced email addresses, or create advanced analytics of your email program.',
    })
    .input(EventWebhookUpdateOauthRequestSchema)
    .output(EventWebhookResponseSchema),
  getUserWebhooksEventSettingsSigned: oc
    .route({
      method: 'GET',
      path: '/user/webhooks/event/settings/signed',
      tags: ['Webhooks'],
      summary: 'Retrieve Signed Webhook Public Key',
      description:
        "**This endpoint allows you to retrieve your signed webhook's public key.**\n\nOnce you have enabled signing of the Event Webhook, you will need the public key provided to verify the signatures on requests coming from Twilio SendGrid. You can retrieve the public key from this endpoint at any time.\n\nFor more information about cryptographically signing the Event Webhook, see [Getting Started with the Event Webhook Security Features](https://sendgrid.com/docs/for-developers/tracking-events/getting-started-event-webhook-security-features).",
    })
    .output(
      z.object({
        public_key: z
          .string()
          .meta({
            description: 'The public key you can use to verify the Twilio SendGrid signature.',
          }),
      }),
    ),
  patchUserWebhooksEventSettingsSigned: oc
    .route({
      method: 'PATCH',
      path: '/user/webhooks/event/settings/signed',
      tags: ['Webhooks'],
      summary: 'Enable/Disable Signed Webhook',
      description:
        '**This endpoint allows you to enable or disable signing of the Event Webhook.**\n\nThis endpoint takes a single boolean request parameter, `enabled`. You may either enable or disable signing of the Event Webhook using this endpoint. Once enabled, you can retrieve your public key using the `/webhooks/event/settings/signed` endpoint.\n\nFor more information about cryptographically signing the Event Webhook, see [Getting Started with the Event Webhook Security Features](https://sendgrid.com/docs/for-developers/tracking-events/getting-started-event-webhook-security-features).',
    })
    .input(z.object({ enabled: z.boolean() }).meta({ examples: [{ enabled: true }] }))
    .output(
      z.object({
        public_key: z
          .string()
          .meta({
            description: 'The public key you can use to verify the Twilio SendGrid signature.',
          }),
      }),
    ),
  postUserWebhooksEventTest: oc
    .route({
      method: 'POST',
      path: '/user/webhooks/event/test',
      tags: ['Webhooks'],
      summary: 'Test Event Notification Settings',
      description:
        '**This endpoint allows you to test your event webhook by sending a fake event notification post to the provided URL.**\n\nSendGrid’s Event Webhook will notify a URL of your choice via HTTP POST with information about events that occur as SendGrid processes your email.\n\nCommon uses of this data are to remove unsubscribes, react to spam reports, determine unengaged recipients, identify bounced email addresses, or create advanced analytics of your email program.\n\n>**Tip**: Retry logic for this endpoint differs from other endpoints, which use a rolling 24-hour retry.\n\nIf your web server does not return a 2xx response type, we will retry a POST request until we receive a 2xx response or the maximum time of 10 minutes has expired.',
      successStatus: 204,
    })
    .input(
      z
        .object({
          oauth_client_id: z
            .string()
            .meta({
              description:
                'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_client_secret and oauth_token_url fields.',
            })
            .exactOptional(),
          oauth_client_secret: z
            .string()
            .meta({
              description:
                'This secret is needed only once to create an access token. SendGrid will store this secret, allowing you to update your Client ID and Token URL without passing the secret to SendGrid again.  When passing data in this field, you must also include the oauth_client_id and oauth_token_url fields.',
            })
            .exactOptional(),
          oauth_token_url: z
            .string()
            .meta({
              description:
                'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider.  When passing data in this field, you must also include the oauth_client_id and oauth_client_secret fields.',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({ description: 'The URL where you would like the test notification to be sent.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              oauth_client_id: 'nisi',
              oauth_client_secret: 'veniam commodo ex sunt',
              oauth_token_url: 'dolor Duis',
              url: 'mollit non ipsum magna',
            },
          ],
        }),
    ),
  getUserWebhooksParseSettings: oc
    .route({
      method: 'GET',
      path: '/user/webhooks/parse/settings',
      tags: ['Webhooks'],
      summary: 'Retrieve all parse settings',
      description:
        '**This endpoint allows you to retrieve all of your current inbound parse settings.**',
    })
    .output(
      z.object({
        result: z
          .array(ParseSettingSchema)
          .meta({ description: 'The list of your current inbound parse settings.' })
          .exactOptional(),
      }),
    ),
  postUserWebhooksParseSettings: oc
    .route({
      method: 'POST',
      path: '/user/webhooks/parse/settings',
      tags: ['Settings - Inbound Parse'],
      summary: 'Create a parse setting',
      description:
        '**This endpoint allows you to create a new inbound parse setting.**\n\nCreating an Inbound Parse setting requires two pieces of information: a `url` and a `hostname`.\n\nThe `hostname` must correspond to a domain authenticated by Twilio SendGrid on your account. If you need to complete domain authentication, you can use the [Twilio SendGrid App](https://app.sendgrid.com/settings/sender_auth) or the "Authenticate a domain" endpoint. See "[How to Set Up Domain Authentication](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-domain-authentication/)" for instructions.\n\nAny email received by the `hostname` will be parsed when you complete this setup. You must also add a Twilio SendGrid MX record to this domain\'s DNS records. See "[Setting up the Inbound Parse Webhook](https://sendgrid.com/docs/for-developers/parsing-email/setting-up-the-inbound-parse-webhook/)" for full instructions.\n\nThe `url` represents a location where the parsed message data will be delivered. Twilio SendGrid will make an HTTP POST request to this `url` with the message data. The `url` must be publicly reachable, and your application must return a `200` status code to signal that the message data has been received.',
      successStatus: 201,
    })
    .input(ParseSettingSchema)
    .output(ParseSettingSchema),
  getUserWebhooksParseSettingsHostname: oc
    .route({
      method: 'GET',
      path: '/user/webhooks/parse/settings/{hostname}',
      tags: ['Settings - Inbound Parse'],
      summary: 'Retrieve a specific parse setting',
      description:
        '**This endpoint allows you to retrieve a specific inbound parse setting by hostname.**\n\nYou can retrieve all your Inbound Parse settings and their associated host names with the "Retrieve all parse settings" endpoint.',
    })
    .input(z.object({ hostname: z.string() }))
    .output(ParseSettingSchema),
  deleteUserWebhooksParseSettingsHostname: oc
    .route({
      method: 'DELETE',
      path: '/user/webhooks/parse/settings/{hostname}',
      tags: ['Settings - Inbound Parse'],
      summary: 'Delete a parse setting',
      description:
        '**This endpoint allows you to delete a specific inbound parse setting by hostname.**\n\nYou can retrieve all your Inbound Parse settings and their associated host names with the "Retrieve all parse settings" endpoint.',
      successStatus: 204,
    })
    .input(z.object({ hostname: z.string() }))
    .output(z.object({})),
  patchUserWebhooksParseSettingsHostname: oc
    .route({
      method: 'PATCH',
      path: '/user/webhooks/parse/settings/{hostname}',
      tags: ['Settings - Inbound Parse'],
      summary: 'Update a parse setting',
      description:
        '**This endpoint allows you to update a specific inbound parse setting by hostname.**\n\nYou can retrieve all your Inbound Parse settings and their associated host names with the "Retrieve all parse settings" endpoint.',
    })
    .input(
      z.object({
        hostname: z.string(),
        send_raw: z
          .boolean()
          .meta({
            description:
              'Indicates if you would like SendGrid to post the original MIME-type content of your parsed email. When this parameter is set to `true`, SendGrid will send a JSON payload of the content of your email.',
          })
          .exactOptional(),
        spam_check: z
          .boolean()
          .meta({
            description:
              'Indicates if you would like SendGrid to check the content parsed from your emails for spam before POSTing them to your domain.',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'The public URL where you would like SendGrid to POST the data parsed from your email. Any emails sent with the given hostname provided (whose MX records have been updated to point to SendGrid) will be parsed and POSTed to this URL.',
          })
          .exactOptional(),
      }),
    )
    .output(ParseSettingSchema),
  getUserWebhooksParseStats: oc
    .route({
      method: 'GET',
      path: '/user/webhooks/parse/stats',
      tags: ['Webhooks'],
      summary: 'Retrieves Inbound Parse Webhook statistics.',
      description:
        "**This endpoint allows you to retrieve the statistics for your Parse Webhook useage.**\n\nSendGrid's Inbound Parse Webhook allows you to parse the contents and attachments of incomming emails. The Parse API can then POST the parsed emails to a URL that you specify. The Inbound Parse Webhook cannot parse messages greater than 30MB in size, including all attachments.\n\nThere are a number of pre-made integrations for the SendGrid Parse Webhook which make processing events easy. You can find these integrations in the [Library Index](https://sendgrid.com/docs/Integrate/libraries.html#-Webhook-Libraries).",
    })
    .input(
      z.object({
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
        start_date: z.string(),
        end_date: z.string().default('The day the request is made.').exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          date: z.string().meta({ description: 'The date that the stats were collected.' }),
          stats: z
            .array(
              z.object({
                metrics: z
                  .object({
                    received: z
                      .number()
                      .meta({
                        description:
                          'The number of emails received and parsed by the Parse Webhook.',
                      }),
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'The Parse Webhook usage statistics.' }),
        }),
      ),
    ),
  postValidationsEmail: oc
    .route({
      method: 'POST',
      path: '/validations/email',
      tags: ['Email Address Validation'],
      summary: 'Validate an email',
      description: '**This endpoint allows you to validate an email address.**',
    })
    .input(
      z
        .object({
          email: z.string().meta({ description: 'The email address that you want to validate.' }),
          source: z
            .string()
            .meta({ description: 'A one-word classifier for where this validation originated.' })
            .exactOptional(),
        })
        .meta({ examples: [{ email: 'example@example.com', source: 'signup' }] }),
    )
    .output(
      z.object({
        result: z.object({
          checks: z
            .object({
              additional: z
                .object({
                  has_known_bounces: z
                    .boolean()
                    .meta({
                      description:
                        'WHether email sent to this address from your account has bounced.',
                    }),
                  has_suspected_bounces: z
                    .boolean()
                    .meta({
                      description:
                        'Whether our model predicts that the email address might bounce.',
                    }),
                })
                .meta({ description: 'Additional checks on the email address.' }),
              domain: z
                .object({
                  has_mx_or_a_record: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the email has appropriate DNS records to deliver a message. ',
                    }),
                  has_valid_address_syntax: z
                    .boolean()
                    .meta({ description: 'Whether the email address syntax is valid.' }),
                  is_suspected_disposable_address: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the domain appears to be from a disposable email address service.',
                    }),
                })
                .meta({ description: 'Checks on the domain portion of the email address.' }),
              local_part: z
                .object({
                  is_suspected_role_address: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the local part of email appears to be a role or group (e.g., hr, admin)',
                    }),
                })
                .meta({ description: 'Checks on the local part of the email address.' }),
            })
            .meta({ description: 'Granular checks for email address validity.' }),
          email: z.email().meta({ description: 'The email being validated' }),
          host: z.hostname().meta({ description: 'The domain of the email address.' }),
          ip_address: z
            .string()
            .meta({ description: 'The IP address associated with this email.' }),
          local: z.string().meta({ description: 'The local part of the email address.' }),
          score: z
            .number()
            .meta({ description: 'A numeric representation of the email validity.' }),
          source: z
            .string()
            .meta({ description: 'The source of the validation, as per the API request.' })
            .exactOptional(),
          suggestion: z
            .string()
            .meta({
              description:
                'A suggested correction in the event of domain name typos (e.g., gmial.com)',
            })
            .exactOptional(),
          verdict: z
            .enum(['Valid', 'Risky', 'Invalid'])
            .meta({
              description: 'A generic classification of whether or not the email address is valid.',
            }),
        }),
      }),
    ),
  getVerifiedSenders: oc
    .route({
      method: 'GET',
      path: '/verified_senders',
      tags: ['Sender Verification'],
      summary: 'Get All Verified Senders',
      description:
        '**This endpoint allows you to retrieve all the Sender Identities associated with an account.**\n\nThis endpoint will return both verified and unverified senders.\n\nYou can limit the number of results returned using the `limit`, `lastSeenID`, and `id` query string parameters.\n\n* `limit` allows you to specify an exact number of Sender Identities to return.\n* `lastSeenID` will return senders with an ID number occuring after the passed in ID. In other words, the `lastSeenID` provides a starting point from which SendGrid will iterate to find Sender Identities associated with your account.\n* `id` will return information about only the Sender Identity passed in the request.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        lastSeenID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ results: z.array(VerifiedSenderResponseSchemaSchema).exactOptional() })),
  postVerifiedSenders: oc
    .route({
      method: 'POST',
      path: '/verified_senders',
      tags: ['Sender Verification'],
      summary: 'Create Verified Sender Request',
      description:
        '**This endpoint allows you to create a new Sender Identify**.\n\nUpon successful submission of a `POST` request to this endpoint, an identity will be created, and a verification email will be sent to the address assigned to the `from_email` field. You must complete the verification process using the sent email to fully verify the sender.\n\nIf you need to resend the verification email, you can do so with the Resend Verified Sender Request, `/resend/{id}`, endpoint.\n\nIf you need to authenticate a domain rather than a Single Sender, see the [Domain Authentication API](https://sendgrid.api-docs.io/v3.0/domain-authentication/authenticate-a-domain).',
      successStatus: 201,
    })
    .input(VerifiedSenderRequestSchemaSchema)
    .output(VerifiedSenderResponseSchemaSchema),
  getVerifiedSendersDomains: oc
    .route({
      method: 'GET',
      path: '/verified_senders/domains',
      tags: ['Sender Verification'],
      summary: 'Domain Warn List',
      description:
        "**This endpoint returns a list of domains known to implement DMARC and categorizes them by failure type — hard failure or soft failure**.\n\nDomains listed as hard failures will not deliver mail when used as a [Sender Identity](https://sendgrid.com/docs/for-developers/sending-email/sender-identity/) due to the domain's DMARC policy settings.\n\nFor example, using a `yahoo.com` email address as a Sender Identity will likely result in the rejection of your mail. For more information about DMARC, see [Everything about DMARC](https://sendgrid.com/docs/ui/sending-email/dmarc/).",
    })
    .output(
      z.object({
        results: z.object({
          hard_failures: z.array(z.string()),
          soft_failures: z.array(z.string()),
        }),
      }),
    ),
  postVerifiedSendersResendId: oc
    .route({
      method: 'POST',
      path: '/verified_senders/resend/{id}',
      tags: ['Sender Verification'],
      summary: 'Resend Verified Sender Request',
      description:
        '**This endpoint allows you to resend a verification email to a specified Sender Identity**.\n\nPassing the `id` assigned to a Sender Identity to this endpoint will resend a verification email to the `from_address` associated with the Sender Identity. This can be useful if someone loses their verification email or needs to have it resent for any other reason.\n\nYou can retrieve the IDs associated with Sender Identities by passing a "Get All Verified Senders" endpoint.',
      successStatus: 204,
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({})),
  getVerifiedSendersStepsCompleted: oc
    .route({
      method: 'GET',
      path: '/verified_senders/steps_completed',
      tags: ['Sender Verification'],
      summary: 'Completed Steps',
      description:
        '**This endpoint allows you to determine which of SendGrid’s verification processes have been completed for an account**.\n\nThis endpoint returns boolean values, `true` and `false`, for [Domain Authentication](https://sendgrid.com/docs/for-developers/sending-email/sender-identity/#domain-authentication), `domain_verified`, and [Single Sender Verification](https://sendgrid.com/docs/for-developers/sending-email/sender-identity/#single-sender-verification), `sender_verified`, for the account.\n\nAn account may have one, both, or neither verification steps completed. If you need to authenticate a domain rather than a Single Sender, see the "Authenticate a domain" endpoint.',
    })
    .output(
      z.object({
        results: z
          .object({
            domain_verified: z.boolean().exactOptional(),
            sender_verified: z.boolean().exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  getVerifiedSendersVerifyToken: oc
    .route({
      method: 'GET',
      path: '/verified_senders/verify/{token}',
      tags: ['Sender Verification'],
      summary: 'Verify Sender Request',
      description:
        "**This endpoint allows you to verify a sender requests.**\n\nThe token is generated by SendGrid and included in a verification email delivered to the address that's pending verification.",
      successStatus: 204,
    })
    .input(z.object({ token: z.string() })),
  deleteVerifiedSendersId: oc
    .route({
      method: 'DELETE',
      path: '/verified_senders/{id}',
      tags: ['Sender Verification'],
      summary: 'Delete Verified Sender',
      description:
        '**This endpoint allows you to delete a Sender Identity**.\n\nPass the `id` assigned to a Sender Identity to this endpoint to delete the Sender Identity from your account.\n\nYou can retrieve the IDs associated with Sender Identities using the "Get All Verified Senders" endpoint.',
      successStatus: 204,
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({})),
  patchVerifiedSendersId: oc
    .route({
      method: 'PATCH',
      path: '/verified_senders/{id}',
      tags: ['Sender Verification'],
      summary: 'Edit Verified Sender',
      description:
        '**This endpoint allows you to update an existing Sender Identity**.\n\nPass the `id` assigned to a Sender Identity to this endpoint as a path parameter. Include any fields you wish to update in the request body in JSON format.\n\nYou can retrieve the IDs associated with Sender Identities by passing a `GET` request to the Get All Verified Senders endpoint, `/verified_senders`.\n\n**Note:** Unlike a `PUT` request, `PATCH` allows you to update only the fields you wish to edit. Fields that are not passed as part of a request will remain unaltered.',
    })
    .input(
      z.object({
        id: z.string(),
        address: z.string().max(100).exactOptional(),
        address2: z.string().max(100).exactOptional(),
        city: z.string().max(150).exactOptional(),
        country: z.string().max(100).exactOptional(),
        from_email: z.email().max(256),
        from_name: z.string().max(256).exactOptional(),
        nickname: z.string().max(100),
        reply_to: z.email().max(256),
        reply_to_name: z.string().max(256).exactOptional(),
        state: z.string().max(2).exactOptional(),
        zip: z.string().max(10).exactOptional(),
      }),
    )
    .output(VerifiedSenderResponseSchemaSchema),
  postWhitelabelDnsEmail: oc
    .route({
      method: 'POST',
      path: '/whitelabel/dns/email',
      tags: ['Email CNAME records'],
      summary: 'Email DNS records to a co-worker',
      description:
        '**This endpoint is used to share DNS records with a colleagues**\n\nUse this endpoint to send SendGrid-generated DNS record information to a co-worker so they can enter it into your DNS provider to validate your domain and link branding. \n\nWhat type of records are sent will depend on whether you have chosen Automated Security or not. When using Automated Security, SendGrid provides you with three CNAME records. If you turn Automated Security off, you are instead given TXT and MX records.\n\nIf you pass a `link_id` to this endpoint, the generated email will supply the DNS records necessary to complete [Link Branding](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-link-branding/) setup. If you pass a `domain_id` to this endpoint, the generated email will supply the DNS records needed to complete [Domain Authentication](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-domain-authentication/). Passing both IDs will generate an email with the records needed to complete both setup steps.\n\nYou can retrieve all your domain IDs from the returned `id` fields for each domain using the "List all authenticated domains" endpoint. You can retrieve all of your link IDs using the "Retrieve all branded links" endpoint.',
      successStatus: 204,
    })
    .input(
      z
        .object({
          domain_id: z.int().min(0).meta({ description: 'The ID of your SendGrid domain record.' }),
          email: z
            .email()
            .meta({ description: 'The email address to send the DNS information to.' }),
          link_id: z.int().min(0),
          message: z
            .string()
            .default('Please set these DNS records in our hosting solution.')
            .meta({
              description:
                'A custom text block to include in the email body sent with the records.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              domain_id: 46873408,
              email: 'my_colleague@example.com',
              link_id: 29719392,
              message: 'DNS Record for verification',
            },
          ],
        }),
    ),
  getWhitelabelDomains: oc
    .route({
      method: 'GET',
      path: '/whitelabel/domains',
      tags: ['Domain Authentication'],
      summary: 'List all authenticated domains',
      description:
        '**This endpoint allows you to retrieve a list of all domains you have authenticated.**',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        exclude_subusers: z.stringbool().exactOptional(),
        username: z.string().exactOptional(),
        domain: z.string().exactOptional(),
      }),
    )
    .output(DomainAuthentication200ResponseSchema),
  postWhitelabelDomains: oc
    .route({
      method: 'POST',
      path: '/whitelabel/domains',
      tags: ['Domain Authentication'],
      summary: 'Authenticate a domain',
      description:
        '**This endpoint allows you to authenticate a domain.**\n\nIf you are authenticating a domain for a subuser, you have two options:\n1. Use the "username" parameter. This allows you to authenticate a domain on behalf of your subuser. This means the subuser is able to see and modify the authenticated domain.\n2. Use the Association workflow (see Associate Domain section). This allows you to authenticate a domain created by the parent to a subuser. This means the subuser will default to the assigned domain, but will not be able to see or modify that authenticated domain. However, if the subuser authenticates their own domain it will overwrite the assigned domain.',
      successStatus: 201,
    })
    .input(
      z
        .object({
          automatic_security: z
            .boolean()
            .meta({
              description:
                'Whether to allow SendGrid to manage your SPF records, DKIM keys, and DKIM key rotation.',
            })
            .exactOptional(),
          custom_dkim_selector: z
            .string()
            .meta({ description: 'Add a custom DKIM selector. Accepts three letters or numbers.' })
            .exactOptional(),
          custom_spf: z
            .boolean()
            .meta({
              description:
                'Specify whether to use a custom SPF or allow SendGrid to manage your SPF. This option is only available to authenticated domains set up for manual security.',
            })
            .exactOptional(),
          default: z
            .boolean()
            .meta({
              description:
                "Whether to use this authenticated domain as the fallback if no authenticated domains match the sender's domain.",
            })
            .exactOptional(),
          domain: z.string().meta({ description: 'Domain being authenticated.' }),
          ips: z
            .array(z.string())
            .meta({
              description:
                'The IP addresses that will be included in the custom SPF record for this authenticated domain.',
            })
            .exactOptional(),
          subdomain: z
            .string()
            .meta({ description: 'The subdomain to use for this authenticated domain.' })
            .exactOptional(),
          username: z
            .string()
            .meta({ description: 'The username associated with this domain.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              automatic_security: false,
              custom_spf: true,
              default: true,
              domain: 'example.com',
              ips: ['192.168.1.1', '192.168.1.2'],
              subdomain: 'news',
              username: 'john@example.com',
            },
          ],
        }),
    )
    .output(AuthenticationDomainSchema),
  getWhitelabelDomainsDefault: oc
    .route({
      method: 'GET',
      path: '/whitelabel/domains/default',
      tags: ['Domain Authentication'],
      summary: 'Get the default authentication',
      description:
        '**This endpoint allows you to retrieve the default authentication for a domain.**\n\nWhen creating or updating a domain authentication, you can set the domain as a default. The default domain will be used to send all mail. If you have multiple authenticated domains, the authenticated domain matching the domain of the From address will be used, and the default will be overridden.\n\nThis endpoint will return a default domain and its details only if a default is set. You are not required to set a default. If you do not set a default domain, this endpoint will return general information about your domain authentication status.',
    })
    .input(z.object({ domain: z.string().exactOptional() }))
    .output(DomainAuthentication200ResponseSchema),
  getWhitelabelDomainsSubuser: oc
    .route({
      method: 'GET',
      path: '/whitelabel/domains/subuser',
      tags: ['Domain Authentication'],
      summary: 'List the authenticated domain associated with the given user.',
      description:
        "**This endpoint allows you to retrieve all of the authenticated domains that have been assigned to a specific subuser.**\n\nAuthenticated domains can be associated with (i.e. assigned to) subusers from a parent account. This functionality allows subusers to send mail using their parent's domain authentication. To associate an authenticated domain with a subuser, the parent account must first authenticate and validate the domain. The parent may then associate the authenticated domain via the subuser management tools.",
    })
    .input(z.object({ username: z.string() }))
    .output(DomainAuthenticationDomainSpfSchema),
  deleteWhitelabelDomainsSubuser: oc
    .route({
      method: 'DELETE',
      path: '/whitelabel/domains/subuser',
      tags: ['Domain Authentication'],
      summary: 'Disassociate an authenticated domain from a given user.',
      description:
        "**This endpoint allows you to disassociate a specific authenticated domain from a subuser.**\n\nAuthenticated domains can be associated with (i.e. assigned to) subusers from a parent account. This functionality allows subusers to send mail using their parent's domain authentication. To associate an authenticated domain with a subuser, the parent account must first authenticate and validate the domain. The parent may then associate the authenticated domain via the subuser management tools.",
      successStatus: 204,
    })
    .input(z.object({ username: z.string().exactOptional() }))
    .output(z.object({})),
  getWhitelabelDomainsDomainId: oc
    .route({
      method: 'GET',
      path: '/whitelabel/domains/{domain_id}',
      tags: ['Domain Authentication'],
      summary: 'Retrieve an authenticated domain',
      description: '**This endpoint allows you to retrieve a specific authenticated domain.**',
    })
    .input(z.object({ domain_id: z.string() }))
    .output(AuthenticationDomainSchema),
  deleteWhitelabelDomainsDomainId: oc
    .route({
      method: 'DELETE',
      path: '/whitelabel/domains/{domain_id}',
      tags: ['Domain Authentication'],
      summary: 'Delete an authenticated domain.',
      description: '**This endpoint allows you to delete an authenticated domain.**',
      successStatus: 204,
    })
    .input(z.object({ domain_id: z.string() }))
    .output(z.object({})),
  patchWhitelabelDomainsDomainId: oc
    .route({
      method: 'PATCH',
      path: '/whitelabel/domains/{domain_id}',
      tags: ['Domain Authentication'],
      summary: 'Update an authenticated domain',
      description:
        '**This endpoint allows you to update the settings for an authenticated domain.**',
    })
    .input(
      z.object({
        domain_id: z.string(),
        custom_spf: z
          .boolean()
          .default(false)
          .meta({
            description: 'Indicates whether to generate a custom SPF record for manual security.',
          })
          .exactOptional(),
        default: z
          .boolean()
          .default(false)
          .meta({ description: 'Indicates whether this is the default authenticated domain.' })
          .exactOptional(),
      }),
    )
    .output(DomainAuthentication200ResponseSchema),
  postWhitelabelDomainsDomainIdSubuser: oc
    .route({
      method: 'POST',
      path: '/whitelabel/domains/{domain_id}/subuser',
      tags: ['Domain Authentication'],
      summary: 'Associate an authenticated domain with a given user.',
      description:
        "**This endpoint allows you to associate a specific authenticated domain with a subuser.**\n\nAuthenticated domains can be associated with (i.e. assigned to) subusers from a parent account. This functionality allows subusers to send mail using their parent's domain authentication. To associate an authenticated domain with a subuser, the parent account must first authenticate and validate the domain. The parent may then associate the authenticated domain via the subuser management tools.",
      successStatus: 201,
    })
    .input(
      z.object({
        domain_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        username: z
          .string()
          .meta({ description: 'Username to associate with the authenticated domain.' }),
      }),
    )
    .output(DomainAuthenticationDomainSpfSchema),
  postWhitelabelDomainsIdIps: oc
    .route({
      method: 'POST',
      path: '/whitelabel/domains/{id}/ips',
      tags: ['Domain Authentication'],
      summary: 'Add an IP to an authenticated domain',
      description: '**This endpoint allows you to add an IP address to an authenticated domain.**',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        ip: z
          .string()
          .meta({
            description:
              'IP to associate with the domain. Used for manually specifying IPs for custom SPF.',
          }),
      }),
    )
    .output(DomainAuthenticationDomainSpfSchema),
  deleteWhitelabelDomainsIdIpsIp: oc
    .route({
      method: 'DELETE',
      path: '/whitelabel/domains/{id}/ips/{ip}',
      tags: ['Domain Authentication'],
      summary: 'Remove an IP from an authenticated domain.',
      description:
        "**This endpoint allows you to remove an IP address from that domain's authentication.**",
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        ip: z.string(),
      }),
    )
    .output(DomainAuthenticationDomainSpfSchema),
  postWhitelabelDomainsIdValidate: oc
    .route({
      method: 'POST',
      path: '/whitelabel/domains/{id}/validate',
      tags: ['Domain Authentication'],
      summary: 'Validate a domain authentication.',
      description:
        '**This endpoint allows you to validate an authenticated domain. If it fails, it will return an error message describing why the domain could not be validated.**',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.object({
        id: z.int().meta({ description: 'The ID of the authenticated domain.' }).exactOptional(),
        valid: z
          .boolean()
          .meta({ description: 'Indicates if this is a valid authenticated domain.' })
          .exactOptional(),
        validation_results: z
          .object({
            dkim1: z
              .object({
                reason: z.string().nullable().exactOptional(),
                valid: z
                  .boolean()
                  .meta({ description: 'Indicates if the DNS record is valid.' })
                  .exactOptional(),
              })
              .meta({ description: 'A DNS record for this authenticated domain.' })
              .exactOptional(),
            dkim2: z
              .object({
                reason: z.string().nullable().exactOptional(),
                valid: z
                  .boolean()
                  .meta({ description: 'Indicates if the DNS record is valid.' })
                  .exactOptional(),
              })
              .meta({ description: 'A DNS record for this authenticated domain.' })
              .exactOptional(),
            mail_cname: z
              .object({
                reason: z
                  .string()
                  .nullable()
                  .meta({ description: 'The reason this record is invalid.' })
                  .exactOptional(),
                valid: z
                  .boolean()
                  .meta({ description: 'Indicates if this DNS record is valid.' })
                  .exactOptional(),
              })
              .meta({ description: 'The CNAME record for the authenticated domain.' })
              .exactOptional(),
            spf: z
              .object({
                reason: z.string().nullable().exactOptional(),
                valid: z
                  .boolean()
                  .meta({ description: 'Indicates if the SPF record is valid.' })
                  .exactOptional(),
              })
              .meta({ description: 'The SPF record for the authenticated domain.' })
              .exactOptional(),
          })
          .meta({
            description:
              'The individual DNS records that are checked when validating, including the reason for any invalid DNS records.',
          })
          .exactOptional(),
      }),
    ),
  getWhitelabelIps: oc
    .route({
      method: 'GET',
      path: '/whitelabel/ips',
      tags: ['Reverse DNS'],
      summary: 'Retrieve all reverse DNS records',
      description:
        '**This endpoint allows you to retrieve all of the Reverse DNS records created by this account.**\n\nYou may include a search key by using the `ip` query string parameter. This enables you to perform a prefix search for a given IP segment (e.g., `?ip="192."`).\n\nUse the `limit` query string parameter to reduce the number of records returned. All records will be returned if you have fewer records than the specified limit.\n\nThe `offset` query string parameter allows you to specify a non-zero index from which records will be returned. For example, if you have ten records, `?offset=5` will return the last five records (at indexes 5 through 9). The list starts at index zero.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ip: z.string().exactOptional(),
      }),
    )
    .output(z.array(ReverseDnsSchema)),
  postWhitelabelIps: oc
    .route({
      method: 'POST',
      path: '/whitelabel/ips',
      tags: ['Reverse DNS'],
      summary: 'Set up reverse DNS',
      description: '**This endpoint allows you to set up reverse DNS.**',
      successStatus: 201,
    })
    .input(
      z
        .object({
          domain: z
            .string()
            .meta({
              description:
                'The root, or sending, domain that will be used to send message from the IP address.',
            }),
          ip: z
            .string()
            .meta({ description: 'The IP address for which you want to set up reverse DNS.' }),
          subdomain: z
            .string()
            .meta({
              description:
                'The subdomain that will be used to send emails from the IP address. This should be the same as the subdomain used to set up an authenticated domain.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ domain: 'example.com', ip: '192.168.1.1', subdomain: 'email' }] }),
    )
    .output(ReverseDnsSchema),
  getWhitelabelIpsId: oc
    .route({
      method: 'GET',
      path: '/whitelabel/ips/{id}',
      tags: ['Reverse DNS'],
      summary: 'Retrieve a reverse DNS record',
      description:
        '**This endpoint allows you to retrieve a reverse DNS record.**\n\nYou can retrieve the IDs associated with all your reverse DNS records using the "Retrieve all reverse DNS records" endpoint.',
    })
    .input(z.object({ id: z.string() }))
    .output(ReverseDnsSchema),
  deleteWhitelabelIpsId: oc
    .route({
      method: 'DELETE',
      path: '/whitelabel/ips/{id}',
      tags: ['Reverse DNS'],
      summary: 'Delete a reverse DNS record',
      description:
        '**This endpoint allows you to delete a reverse DNS record.**\n\nA call to this endpoint will respond with a 204 status code if the deletion was successful.\n\nYou can retrieve the IDs associated with all your reverse DNS records using the "Retrieve all reverse DNS records" endpoint.',
      successStatus: 204,
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({})),
  postWhitelabelIpsIdValidate: oc
    .route({
      method: 'POST',
      path: '/whitelabel/ips/{id}/validate',
      tags: ['Reverse DNS'],
      summary: 'Validate a reverse DNS record',
      description:
        '**This endpoint allows you to validate a reverse DNS record.**\n\nAlways check the `valid` property of the response’s `validation_results.a_record` object. This field will indicate whether it was possible to validate the reverse DNS record. If the `validation_results.a_record.valid` is `false`, this indicates only that Twilio SendGrid could not determine the validity your reverse DNS record — it may still be valid.\n\nIf validity couldn’t be determined, you can check the value of `validation_results.a_record.reason` to find out why.\n\nYou can retrieve the IDs associated with all your reverse DNS records using the "Retrieve all reverse DNS records" endpoint.',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        id: z.int().meta({ description: 'The ID of the reverse DNS record.' }),
        valid: z
          .union([z.literal(true), z.literal(false)])
          .meta({ description: 'Indicates if the reverse DNS record is valid.' }),
        validation_results: z
          .object({
            a_record: z
              .object({
                reason: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The reason the reverse DNS record could not be validated. Is `null` if the reverse DNS record was validated.',
                  }),
                valid: z
                  .union([z.literal(true), z.literal(false)])
                  .meta({ description: 'Indicates if the reverse DNS record could be validated.' }),
              })
              .exactOptional(),
          })
          .meta({ description: 'The specific results of the validation.' }),
      }),
    ),
  getWhitelabelLinks: oc
    .route({
      method: 'GET',
      path: '/whitelabel/links',
      tags: ['Link branding'],
      summary: 'Retrieve all branded links',
      description:
        '**This endpoint allows you to retrieve all branded links**.\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(LinkBranding200ResponseSchema)),
  postWhitelabelLinks: oc
    .route({
      method: 'POST',
      path: '/whitelabel/links',
      tags: ['Link branding'],
      summary: 'Create a branded link',
      description:
        '**This endpoint allows you to create a new branded link.**\n\nTo create the link branding, supply the root domain and, optionally, the subdomain — these go into separate fields in your request body. The root domain should match your FROM email address. If you provide a  subdomain, it must be different from the subdomain you used for authenticating your domain.\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
      successStatus: 201,
    })
    .input(
      z
        .object({
          default: z
            .union([z.literal(true), z.literal(false)])
            .meta({
              description:
                'Indicates if you want to use this link branding as the default or fallback. When setting a new default, the existing default link branding will have its default status removed automatically.',
            })
            .exactOptional(),
          domain: z
            .string()
            .meta({
              description:
                'The root domain for the subdomain that you are creating the link branding for. This should match your FROM email address.',
            }),
          subdomain: z
            .string()
            .meta({
              description:
                'The subdomain to create the link branding for. Must be different from the subdomain you used for authenticating your domain.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ default: true, domain: 'example.com', subdomain: 'mail' }] }),
    )
    .output(LinkBranding200ResponseSchema),
  getWhitelabelLinksDefault: oc
    .route({
      method: 'GET',
      path: '/whitelabel/links/default',
      tags: ['Link branding'],
      summary: 'Retrieve the default branded link',
      description:
        '**This endpoint allows you to retrieve the default branded link.**\n\nThe default branded link is the actual URL to be used when sending messages. If you have more than one branded link, the default is determined by the following order:\n\n* The validated branded link marked as `default` (set when you call the "Create a branded link" endpoint or by calling the "Update a branded link" endpoint on an existing link)\n* Legacy branded links (migrated from the whitelabel wizard)\n* Default SendGrid-branded links (i.e., `100.ct.sendgrid.net`)\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
    })
    .input(z.object({ domain: z.string().exactOptional() }))
    .output(LinkBranding200ResponseSchema),
  getWhitelabelLinksSubuser: oc
    .route({
      method: 'GET',
      path: '/whitelabel/links/subuser',
      tags: ['Link branding'],
      summary: "Retrieve a subuser's branded link",
      description:
        "**This endpoint allows you to retrieve the branded link associated with a subuser.**\n\nLink branding can be associated with subusers from the parent account. This functionality allows subusers to send mail using their parent's link branding. To associate link branding, the parent account must first create a branded link and then validate it. The parent may then associate that branded link with a subuser via the API or the [Subuser Management page of the Twilio SendGrid App](https://app.sendgrid.com/settings/subusers).",
    })
    .input(z.object({ username: z.string() }))
    .output(LinkBranding200ResponseSchema),
  deleteWhitelabelLinksSubuser: oc
    .route({
      method: 'DELETE',
      path: '/whitelabel/links/subuser',
      tags: ['Link branding'],
      summary: 'Disassociate a branded link from a subuser',
      description:
        "**This endpoint allows you to take a branded link away from a subuser.**\n\nLink branding can be associated with subusers from the parent account. This functionality allows subusers to send mail using their parent's link branding. To associate link branding, the parent account must first create a branded link and validate it. The parent may then associate that branded link with a subuser via the API or the [Subuser Management page of the Twilio SendGrid App](https://app.sendgrid.com/settings/subusers).\n\nYour request will receive a response with a 204 status code if the disassociation was successful.",
      successStatus: 204,
    })
    .input(z.object({ username: z.string() }))
    .output(z.object({})),
  getWhitelabelLinksId: oc
    .route({
      method: 'GET',
      path: '/whitelabel/links/{id}',
      tags: ['Link branding'],
      summary: 'Retrieve a branded link',
      description:
        '**This endpoint allows you to retrieve a specific branded link by providing its ID.**\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(LinkBranding200ResponseSchema),
  deleteWhitelabelLinksId: oc
    .route({
      method: 'DELETE',
      path: '/whitelabel/links/{id}',
      tags: ['Link branding'],
      summary: 'Delete a branded link',
      description:
        '**This endpoint allows you to delete a branded link.**\n\nYour request will receive a response with a 204 status code if the deletion was successful. The call does not return the link\'s details, so if you wish to record these make sure you call the  "Retrieve a branded link" endpoint *before* you request its deletion.\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({})),
  patchWhitelabelLinksId: oc
    .route({
      method: 'PATCH',
      path: '/whitelabel/links/{id}',
      tags: ['Link branding'],
      summary: 'Update a branded link',
      description:
        "**This endpoint allows you to update a specific branded link. You can use this endpoint to change a branded link's default status.**\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.",
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        default: z
          .union([z.literal(true), z.literal(false)])
          .meta({
            description:
              'Indicates if the branded link is set as the default. When setting a new default, the existing default link branding will have its default status removed automatically.',
          })
          .exactOptional(),
      }),
    )
    .output(LinkBranding200ResponseSchema),
  postWhitelabelLinksIdValidate: oc
    .route({
      method: 'POST',
      path: '/whitelabel/links/{id}/validate',
      tags: ['Link branding'],
      summary: 'Validate a branded link',
      description:
        '**This endpoint allows you to validate a branded link.**\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.object({
        id: z.int().meta({ description: 'The ID of the branded link.' }),
        valid: z
          .union([z.literal(true), z.literal(false)])
          .meta({ description: 'Indicates if the link branding is valid.' }),
        validation_results: z
          .object({
            domain_cname: z
              .object({
                reason: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Null if the DNS record is valid. If the DNS record is invalid, this will explain why.',
                  }),
                valid: z
                  .union([z.literal(true), z.literal(false)])
                  .meta({ description: 'Indicates if this DNS record is valid.' }),
              })
              .meta({
                description:
                  'The DNS record generated for the sending domain used for this branded link.',
              }),
            owner_cname: z
              .object({
                reason: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Null if valid. If the DNS record is invalid, this will explain why.',
                  }),
                valid: z
                  .union([z.literal(true), z.literal(false)])
                  .meta({ description: 'Indicates if the DNS record is valid.' }),
              })
              .meta({ description: 'The DNS record created to verify the branded link.' })
              .exactOptional(),
          })
          .meta({
            description:
              'The individual validation results for each of the DNS records associated with this branded link.',
          }),
      }),
    ),
  postWhitelabelLinksLinkIdSubuser: oc
    .route({
      method: 'POST',
      path: '/whitelabel/links/{link_id}/subuser',
      tags: ['Link branding'],
      summary: 'Associate a branded link with a subuser',
      description:
        "**This endpoint allows you to associate a branded link with a subuser account.**\n\nLink branding can be associated with subusers from the parent account. This functionality allows subusers to send mail using their parent's link branding. To associate link branding, the parent account must first create a branded link and validate it. The parent may then associate that branded link with a subuser via the API or the [Subuser Management page of the Twilio SendGrid App](https://app.sendgrid.com/settings/subusers).",
    })
    .input(
      z.object({
        link_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        username: z
          .string()
          .meta({
            description:
              'The username of the subuser account that you want to associate the branded link with.',
          })
          .exactOptional(),
      }),
    )
    .output(LinkBranding200ResponseSchema),
}

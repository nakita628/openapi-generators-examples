import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AbTestVersionClicksSchema,
  AbTestVersionStatsSchema,
  AutomationWorkflowDefinitionSchema,
  AutomationWorkflowEditableSchema,
  AutomationWorkflowMetricsSchema,
  BalanceDefinitionSchema,
  BalanceLimitSchema,
  BatchAcceptedResponseSchema,
  CartSchema,
  CompanySchema,
  ConfigurationSchema,
  ConsentGroupSchema,
  ConsentGroupsListResponseSchema,
  ConversationsMessageSchema,
  ConversionSourceMetricsSchema,
  CreateConsentGroupRequestSchema,
  CreateUpdateFolderSchema,
  DealSchema,
  FileDataSchema,
  GetCampaignRecipientsSchema,
  GetCampaignStatsSchema,
  GetCategoryDetailsSchema,
  GetContactDetailsSchema,
  GetContactsSchema,
  GetCouponCollectionSchema,
  GetEventsListSchema,
  GetExtendedCampaignOverviewSchema,
  GetExtendedCampaignStatsSchema,
  GetFolderSchema,
  GetListSchema,
  GetProductDetailsSchema,
  GetSmsCampaignOverviewSchema,
  GetSmsCampaignStatsSchema,
  GetSmtpTemplateOverviewSchema,
  GetSsoTokenSchema,
  GetWebhookSchema,
  InviteuserSchema,
  LoyaltyProgramSchema,
  NoteDataSchema,
  NoteSchema,
  NotificationSchema,
  OrderSchema,
  PipelineSchema,
  PipelinesSchema,
  PostContactInfoSchema,
  RedeemSchema,
  RuleConditionResponseSchema,
  SendTransacSmsSchema,
  TaskReminderSchema,
  TaskSchema,
  TierGroupSchema,
  TierSchema,
  TransactionSchema,
  ValueResponseSchema,
  VariablesItemsSchema,
  WalletPassInstallUrlSchema,
  WalletPassRedeemResponseSchema,
  WhatsappCampStatsSchema,
} from './components'

export const contract = {
  getAccount: oc
    .route({
      method: 'GET',
      path: '/account',
      tags: ['Account'],
      summary: 'Get account details',
      description:
        'Retrieves details of your Brevo account.\n\n**Use this to:**\n- Get account information (email, name, company, address)\n- Check plan details (type, credits, expiration)\n- Get relay information (for transactional emails)\n- Check Marketing Automation status\n- Access organization and user identifiers\n\n**Key information returned:**\n- Complete account details (organization ID, user ID, company information)\n- Address and contact information\n- Plan configurations and credit allocations across different verticals\n- Marketing Automation settings and tracker key (when enabled)\n- SMTP relay configuration for transactional emails\n- Enterprise features availability status\n\n**Important considerations:**\n- Provides comprehensive account overview for billing and configuration management\n- Essential for understanding current plan limitations and feature availability\n- Marketing Automation key is only returned when Marketing Automation is enabled on the account\n- Plan verticals show detailed breakdown across Marketing, Chat, and CRM categories (only returned when plan verticals are available)\n- Relay configuration crucial for transactional email setup and deliverability\n- Enterprise status determines access to advanced features and sub-account management\n',
      successDescription: 'Account information retrieved successfully',
    })
    .output(
      type(
        type(
          type({
            organization_id: type('string').describe('Unique identifier for the organization'),
            user_id: type('number.integer').describe('Unique identifier for the user'),
            enterprise: type('boolean').describe(
              'Indicates if the account has enterprise features',
            ),
            companyName: type('string').describe('Name of the company'),
            email: type('string.email').describe('Login Email'),
            firstName: type('string').describe('First Name'),
            lastName: type('string').describe('Last Name'),
          }),
        ).and(
          type({
            'address?': type({
              city: type('string').describe('City information'),
              country: type('string').describe('Country information'),
              street: type('string').describe('Street information'),
              zipCode: type('string').describe('Zip Code information'),
            }).describe('Address informations'),
          }),
        ),
      ).and(
        type({
          'marketingAutomation?': type({
            enabled: type('boolean').describe(
              'Status of Marketing Automation Plateform activation\nfor your account (true=enabled, false=disabled)',
            ),
            'key?': type('string').describe('Marketing Automation Tracker ID'),
          }),
          plan: type(
            type({
              credits: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('Remaining credits of the user'),
              creditsType: type("'sendLimit'").describe(
                'This is the type of the credit, "Send Limit" is one\nof the possible types of credit of a user. "Send\nLimit" implies the total number of emails you can\nsend to the subscribers in your account.',
              ),
              'endDate?': type('string').describe(
                'Date of the period from which the plan will end\n(Unix timestamp format)',
              ),
              'startDate?': type('string').describe(
                'Date of the period from which the plan will start\n(Unix timestamp format)',
              ),
              type: type("'payAsYouGo' | 'free' | 'subscription' | 'sms'").describe(
                'Displays the plan type of the user',
              ),
            }),
          )
            .array()
            .describe('Information about your plans and credits'),
          'planVerticals?': type(
            type({
              planCategory: type("'Marketing' | 'Chat' | 'CRM'").describe('Category of the plan'),
              planType: type('string').describe('Type of plan within the category'),
              name: type('string').describe('Name of the plan'),
              status: type("'active' | 'inactive'").describe('Current status of the plan'),
              'startDate?': type('string').describe('Plan start date (Unix timestamp)'),
              'endDate?': type('string').describe('Plan end date (Unix timestamp)'),
              'users?': type({
                purchasedSeats: type('string').describe('Number of purchased user seats'),
                usedSeats: type('string').describe('Number of used user seats'),
              }).describe('User seat information for the plan'),
              'credits?': type('string').describe(
                'Credits allocated for this plan category (optional, may not be present for all plan categories)',
              ),
            }),
          )
            .array()
            .describe('Detailed information about different plan categories'),
          relay: type({
            data: type({
              port: type('number.integer').describe('Port used for SMTP Relay'),
              relay: type('string').describe('URL of the SMTP Relay'),
              userName: type('string.email').describe(
                'Email to use as login on transactional platform',
              ),
            }).describe('Data regarding the transactional email account'),
            enabled: type('boolean').describe(
              'Status of your transactional email Account\n(true=Enabled, false=Disabled)',
            ),
          }).describe('Information about your transactional email account'),
        }),
      ),
    ),
  postCorporateGroup: oc
    .route({
      method: 'POST',
      path: '/corporate/group',
      tags: ['Master account'],
      summary: 'Create a new group of sub-accounts',
      description: 'This endpoint allows to create a group of sub-accounts',
      successStatus: 201,
      successDescription: 'Group ID',
    })
    .input(
      type({
        groupName: type('string').describe('The name of the group of sub-accounts'),
        'subAccountIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Pass the list of sub-account Ids to be included in the group'),
      }),
    )
    .output(type({ 'id?': 'string' })),
  putCorporateGroupUnlinkGroupIdSubAccounts: oc
    .route({
      method: 'PUT',
      path: '/corporate/group/unlink/{groupId}/subAccounts',
      tags: ['Master account'],
      summary: 'Delete sub-account from group',
      description: 'This endpoint allows you to remove a sub-organization from a group.',
      successStatus: 204,
      successDescription: 'SubAccounts removed from the group',
    })
    .input(
      type({
        groupId: type('string'),
        subAccountIds: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('List of sub-account ids'),
      }),
    ),
  getCorporateGroupId: oc
    .route({
      method: 'GET',
      path: '/corporate/group/{id}',
      tags: ['Master account'],
      summary: 'GET a group details',
      description:
        'This endpoint allows you to retrieve a specific group’s information such as\nthe list of sub-organizations and the user associated with the group.',
      successDescription: 'Group details',
    })
    .input(type({ id: type('string') }))
    .output(
      type({
        'group?': type({
          'createdAt?': type('string').describe('Group creation date'),
          'groupName?': type('string').describe('Name of the group'),
          'id?': type('string').describe('Group id'),
        }),
        'sub-accounts?': type(
          type({
            'companyName?': type('string').describe('Name of the sub-account organzation'),
            'createdAt?': type('string').describe('Creation date of the sub-account organzation'),
            'id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Id of the sub-account organzation'),
          }),
        ).array(),
        'users?': type(
          type({
            'email?': type('string').describe('Email address of the user'),
            'firstName?': type('string').describe('First name of the user'),
            'lastName?': type('string').describe('Last name of the user'),
          }),
        ).array(),
      }),
    ),
  putCorporateGroupId: oc
    .route({
      method: 'PUT',
      path: '/corporate/group/{id}',
      tags: ['Master account'],
      summary: 'Update a group of sub-accounts',
      description: 'This endpoint allows to update a group of sub-accounts',
      successStatus: 204,
      successDescription: 'Group details updated',
    })
    .input(
      type({
        id: type('string'),
        'groupName?': type('string').describe('The name of the group of sub-accounts'),
        'subAccountIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Pass the list of sub-account Ids to be included in the group'),
      }),
    ),
  deleteCorporateGroupId: oc
    .route({
      method: 'DELETE',
      path: '/corporate/group/{id}',
      tags: ['Master account'],
      summary: 'Delete a group',
      description:
        'This endpoint allows you to delete a group of sub-organizations. When a\ngroup is deleted, the sub-organizations are no longer part of this group.\nThe users associated with the group are no longer associated with the group\nonce deleted.',
      successStatus: 204,
      successDescription: 'Group deleted',
    })
    .input(type({ id: type('string') })),
  getCorporateGroups: oc
    .route({
      method: 'GET',
      path: '/corporate/groups',
      tags: ['Master account'],
      summary: 'Get the list of groups',
      description: 'This endpoint allows you to list all groups created on your Admin account.',
      successDescription: 'list of all the sub-account groups',
    })
    .output(
      type(
        type({
          'groupName?': type('string').describe('The name of the group of sub-accounts'),
          'id?': type('string').describe('Unique id of the group'),
        }),
      ).array(),
    ),
  getCorporateInvitedUsers: oc
    .route({
      method: 'GET',
      path: '/corporate/invited/users',
      tags: ['Master account'],
      summary: 'Get the list of all admin users',
      description:
        'This endpoint allows you to list all Admin users of your Admin account. You\ncan filter users by type (active or pending) and paginate results using\noffset and limit.',
      successDescription: 'list of all admin users',
    })
    .input(
      type({
        'type?': type('string'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'users?': type(
          type({
            email: type('string').describe('Email address of the user.'),
            feature_access: type({
              'analytics?': type('string[]').describe('Analytics dashboard accessibility'),
              'api_keys?': type('string[]').describe('Api keys accessiblity.'),
              'apps_management?': type('string[]').describe(
                'Apps management accessiblity | Not available in\nENTv2',
              ),
              'create_sub_organizations?': type('string[]').describe(
                'Authorization to create sub-organization in the\nadmin account. If the user creating the\nsub-organization, belongs to a group, the user must\nchoose a group at the sub-organization creation.',
              ),
              'manage_sub_organizations?': type('string[]').describe(
                'Authorization to manage and access sub-organizations\nin the admin account.',
              ),
              'my_plan?': type('string[]').describe('My plan accessiblity.'),
              'sub_organization_groups?': type('string[]').describe(
                'Group creation, modification or deletion\naccessibility',
              ),
              'user_management?': type('string[]').describe('User management accessiblity.'),
            }).describe(
              'Feature accessiblity given to the user. (Required only\nif status is active)',
            ),
            groups: type({
              'id?': type('string').describe('group id'),
              'name?': type('string').describe('group name'),
            }).describe('Admin user groups list'),
            is_owner: type('string').describe(
              'Flag for indicating is user owner of the organization.',
            ),
            status: type('string').describe('Status of the invited user.'),
          }),
        )
          .array()
          .describe('Get invited users list'),
      }),
    ),
  getCorporateIp: oc
    .route({
      method: 'GET',
      path: '/corporate/ip',
      tags: ['Master account'],
      summary: 'List of all IPs',
      description:
        'This endpoint allows you to retrieve the list of active IPs on your Admin\naccount',
      successDescription: 'List of all IPs',
    })
    .output(
      type(type({ 'domain?': 'string', 'ip?': 'string', 'transactional?': 'boolean' })).array(),
    ),
  getCorporateMasterAccount: oc
    .route({
      method: 'GET',
      path: '/corporate/masterAccount',
      tags: ['Master account'],
      summary: 'Get the details of requested master account',
      description: 'This endpoint will provide the details of the master account.',
      successDescription: 'Master account details',
    })
    .output(
      type({
        'billingInfo?': type({
          'address?': type({
            'countryCode?': type('string').describe('Country code'),
            'locality?': type('string').describe('Locality'),
            'postalCode?': type('string').describe('Postal code'),
            'stateCode?': type('string').describe('State code'),
            'streetAddress?': type('string').describe('Street address'),
          }).describe('Billing address of master account'),
          'companyName?': type('string').describe('Company name of master account'),
          'email?': type('string').describe('Billing email id of master account'),
          'name?': type({
            'familyName?': type('string').describe('Last name for billing'),
            'givenName?': type('string').describe('First name for billing'),
          }).describe('Billing name of master account holder'),
        }).describe('Billing details of the master account organization'),
        'companyName?': type('string').describe('Company name of master account organization'),
        'currencyCode?': type('string').describe(
          'Currency code of the master account organization',
        ),
        'email?': type('string').describe('Email id of master account'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unique identifier of the master account organization'),
        'planInfo?': type({
          'currencyCode?': type('string').describe('Plan currency'),
          'features?': type(
            type({
              'name?': type('string').describe('Name of the feature'),
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity provided in the plan'),
              'quantityWithOverages?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'Quantity with overages provided in the plan (only\napplicable on ENTv2)',
                ),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity remaining in the plan'),
              'unitValue?': type('string').describe('Unit value of the feature'),
              'used?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity consumed by master'),
              'usedOverages?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'Quantity consumed by sub-organizations over the\nadmin plan limit (only applicable on ENTv2)',
                ),
            }),
          )
            .array()
            .describe('List of provided features in the plan'),
          'nextBillingAt?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Timestamp of next billing date'),
          'planPeriod?': type("'month' | 'year'").describe('Plan period type'),
          'price?': type('number').describe('Plan amount'),
          'subAccounts?': type('number.integer').describe('Number of sub-accounts'),
        }).describe('Plan details'),
        'timezone?': type('string').describe('Timezone of the master account organization'),
      }),
    ),
  postCorporateSsoToken: oc
    .route({
      method: 'POST',
      path: '/corporate/ssoToken',
      tags: ['Master account'],
      summary: 'Generate SSO token to access admin account',
      description:
        'This endpoint generates an SSO token to authenticate and access the admin\naccount using the endpoint\nhttps://account-app.brevo.com/account/login/corporate/sso/[token], where\n[token] will be replaced by the actual token.',
      successDescription: 'Session token',
    })
    .input(type({ email: type('string').describe('User email of admin account') }))
    .output(GetSsoTokenSchema),
  getCorporateSubAccount: oc
    .route({
      method: 'GET',
      path: '/corporate/subAccount',
      tags: ['Master account'],
      summary: 'Get the list of all the sub-accounts of the master account.',
      description:
        'This endpoint will provide the list all the sub-accounts of the master\naccount.',
      successDescription: 'Sub-accounts list',
    })
    .input(
      type({
        offset: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        limit: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'count?': type('number.integer').describe('Total number of subaccounts'),
        'subAccounts?': type(
          type({
            active: type('boolean').describe('Whether the sub-account is active or not'),
            companyName: type('string').describe('Name of the sub-account company'),
            createdAt: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Timestamp when the sub-account was created'),
            groups: type(
              type({
                'id?': type('string').describe('Group identifier'),
                'name?': type('string').describe('Name of the group'),
              }),
            )
              .array()
              .describe('Group details'),
            id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('id of the sub-account'),
          }),
        ).array(),
      }),
    ),
  postCorporateSubAccount: oc
    .route({
      method: 'POST',
      path: '/corporate/subAccount',
      tags: ['Master account'],
      summary: 'Create a new sub-account under a master account.',
      description: 'This endpoint will create a new sub-account under a master account',
      successStatus: 201,
      successDescription: 'Created sub-account ID',
    })
    .input(
      type({
        companyName: type('string').describe('Set the name of the sub-account company'),
        email: type('string').describe('Email address for the organization'),
        'groupIds?': type('string[]').describe('Set the group(s) for the sub-account'),
        'language?': type("'en' | 'fr' | 'it' | 'es' | 'pt' | 'de'").describe(
          'Set the language of the sub-account',
        ),
        'timezone?': type('string').describe('Set the timezone of the sub-account'),
      }),
    )
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the sub-account created'),
      }),
    ),
  postCorporateSubAccountIpAssociate: oc
    .route({
      method: 'POST',
      path: '/corporate/subAccount/ip/associate',
      tags: ['Master account'],
      summary: 'Associate an IP to sub-accounts',
      description: 'This endpoint allows to associate an IP to sub-accounts',
      successStatus: 201,
      successDescription: 'IP has been associated with sub-accounts successfully',
    })
    .input(
      type({
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Pass the list of sub-account Ids to be associated with the IP\naddress'),
        ip: type('string').describe('IP address'),
      }),
    )
    .output(type({})),
  putCorporateSubAccountIpDissociate: oc
    .route({
      method: 'PUT',
      path: '/corporate/subAccount/ip/dissociate',
      tags: ['Master account'],
      summary: 'Dissociate an IP to sub-accounts',
      description: 'This endpoint allows to dissociate an IP from sub-accounts',
      successStatus: 204,
      successDescription: 'IP has been dissociated from sub-accounts successfully',
    })
    .input(
      type({
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Pass the list of sub-account Ids to be dissociated from the IP\naddress'),
        ip: type('string').describe('IP address'),
      }),
    ),
  postCorporateSubAccountKey: oc
    .route({
      method: 'POST',
      path: '/corporate/subAccount/key',
      tags: ['Master account'],
      summary: 'Create an API key for a sub-account',
      description: 'This endpoint will generate an API v3 key for a sub-account',
      successStatus: 201,
      successDescription: 'API key',
    })
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the sub-account organization'),
        name: type('string').describe('Name of the API key'),
      }),
    )
    .output(
      type({
        key: type('string').describe('API key'),
        status: type('string').describe('Status of the API operation.'),
      }),
    ),
  postCorporateSubAccountSsoToken: oc
    .route({
      method: 'POST',
      path: '/corporate/subAccount/ssoToken',
      tags: ['Master account'],
      summary: 'Generate SSO token to access sub-account',
      description:
        'This endpoint generates an sso token to authenticate and access a\nsub-account of the master using the account endpoint\nhttps://account-app.brevo.com/account/login/sub-account/sso/[token], where\n[token] will be replaced by the actual token.',
      successDescription: 'Session token',
    })
    .input(
      type({
        'email?': type('string').describe('User email of sub-account organization'),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the sub-account organization'),
        'target?': type(
          "'automation' | 'email_campaign' | 'contacts' | 'landing_pages' | 'email_transactional' | 'senders' | 'sms_campaign' | 'sms_transactional'",
        ).describe(
          '**Set target after login success** * **automation** - Redirect\nto Automation after login * **email_campaign** - Redirect to\nEmail Campaign after login * **contacts** - Redirect to Contacts\nafter login * **landing_pages** - Redirect to Landing Pages\nafter login * **email_transactional** - Redirect to Email\nTransactional after login * **senders** - Redirect to Senders\nafter login * **sms_campaign** - Redirect to Sms Campaign after\nlogin * **sms_transactional** - Redirect to Sms Transactional\nafter login',
        ),
        'url?': type('string').describe(
          'Set the full target URL after login success. The user will land\ndirectly on this target URL after login',
        ),
      }),
    )
    .output(GetSsoTokenSchema),
  getCorporateSubAccountId: oc
    .route({
      method: 'GET',
      path: '/corporate/subAccount/{id}',
      tags: ['Master account'],
      summary: 'Get sub-account details',
      description: 'This endpoint will provide the details for the specified sub-account company',
      successDescription: 'Sub-account organization details',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'companyName?': type('string').describe('Sub-account company name'),
        'email?': type('string').describe('Email id of the sub-account organization'),
        'groups?': type(
          type({
            'id?': type('string').describe('Group id'),
            'name?': type('string').describe('Name of the group'),
          }),
        )
          .array()
          .describe('List of groups associated with the sub-account'),
        'name?': type('string').describe('Name of the sub-account user'),
        'planInfo?': type({
          'credits?': type({
            'emails?': type({
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity of email messaging limits provided'),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Available email messaging limits for use'),
            }).describe('Email credits remaining on the sub-account'),
            'externalFeeds?': type({
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity of externalFeeds messaging limits\nprovided'),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Available externalFeeds messaging limits for use'),
            }).describe('externalFeeds credits remaining on the sub-account'),
            'sms?': type({
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity of SMS messaging limits provided'),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Available SMS messaging limits for use'),
            }).describe('SMS credits remaining on the sub-account'),
            'whatsapp?': type({
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity of whatsapp messaging limits provided'),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Available whatsapp messaging limits for use'),
            }).describe('Whatsapp credits remaining on the sub-account'),
            'wpSubscribers?': type({
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity of Push sending limits provided'),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Available Push sending limits for use'),
            }).describe('Push credits remaining on the sub-account'),
          }).describe('Credits quota and remaining credits on the sub-account'),
          'features?': type({
            'inbox?': type({
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity of inbox provided'),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Available inboxes for use'),
            }).describe('Inbox details / Not applicable on ENTv2'),
            'landingPage?': type({
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity of landing pages provided'),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Available landing pages for use'),
            }).describe('Landing page details / Not applicable on ENTv2'),
            'salesUsers?': type({
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity of sales users provided'),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Available sales users for use'),
            }).describe('Sales and service users to use phone, sales and\nconversations'),
            'users?': type({
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity of marketing users provided'),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Available marketing users for use'),
            }).describe('Marketing users to manage the marketing channels'),
          }).describe('Features available on the sub-account'),
          'planType?': type('string').describe('type of the plan'),
        }).describe('Sub-account plan details'),
      }),
    ),
  deleteCorporateSubAccountId: oc
    .route({
      method: 'DELETE',
      path: '/corporate/subAccount/{id}',
      tags: ['Master account'],
      summary: 'Delete a sub-account',
      description:
        'Permanently deletes a sub-account from the corporate master account. Once deleted, all data associated with the sub-account organization is removed and cannot be recovered, so ensure the sub-account is no longer needed before proceeding.',
      successStatus: 204,
      successDescription: 'Returned when sub-account is deleted succesfully',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  putCorporateSubAccountIdApplicationsToggle: oc
    .route({
      method: 'PUT',
      path: '/corporate/subAccount/{id}/applications/toggle',
      tags: ['Master account'],
      summary: 'Enable/disable sub-account application(s)',
      description:
        'API endpoint for the Corporate owner to enable/disable applications on the\nsub-account',
      successStatus: 204,
      successDescription: 'Sub-account application(s) enabled/disabled',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'analytics?': type('boolean').describe(
          "Set this field to enable or disable Analytics on the\nsub-account. Requires the master account's plan to include\nAnalytics; otherwise the call returns a 400 error.",
        ),
        'automation?': type('boolean').describe(
          'Set this field to enable or disable Automation on the\nsub-account',
        ),
        'conversations?': type('boolean').describe(
          'Set this field to enable or disable Conversations on the\nsub-account',
        ),
        'crm?': type('boolean').describe(
          'Set this field to enable or disable Sales CRM on the sub-account',
        ),
        'email-campaigns?': type('boolean').describe(
          'Set this field to enable or disable Email Campaigns on the\nsub-account',
        ),
        'facebook-ads?': type('boolean').describe(
          'Set this field to enable or disable Facebook ads on the\nsub-account',
        ),
        'inbox?': type('boolean').describe(
          'Set this field to enable or disable Inbox on the sub-account /\nNot applicable on ENTv2',
        ),
        'landing-pages?': type('boolean').describe(
          'Set this field to enable or disable Landing pages on the\nsub-account',
        ),
        'meetings?': type('boolean').describe(
          'Set this field to enable or disable Meetings on the sub-account',
        ),
        'sms-campaigns?': type('boolean').describe(
          'Set this field to enable or disable SMS Marketing on the\nsub-account',
        ),
        'transactional-emails?': type('boolean').describe(
          'Set this field to enable or disable Transactional Email on the\nsub-account',
        ),
        'transactional-sms?': type('boolean').describe(
          'Set this field to enable or disable Transactional SMS on the\nsub-account',
        ),
        'web-push?': type('boolean').describe(
          'Set this field to enable or disable Web Push on the sub-account',
        ),
        'whatsapp?': type('boolean').describe(
          'Set this field to enable or disable Whatsapp campaigns on the\nsub-account',
        ),
      }),
    ),
  putCorporateSubAccountIdPlan: oc
    .route({
      method: 'PUT',
      path: '/corporate/subAccount/{id}/plan',
      tags: ['Master account'],
      summary: 'Update sub-account plan',
      description:
        'This endpoint will update the sub-account plan. On the Corporate solution\nnew version v2, you can set an unlimited number of credits in your\nsub-organization. Please pass the value “-1" to set the consumable in\nunlimited mode.',
      successStatus: 204,
      successDescription: 'Sub account plan updated',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'credits?': type({
          'email?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
            ),
          'externalFeeds?': type('number').describe(
            'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
          ),
          'sms?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only'),
          'whatsapp?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
            ),
          'wpSubscribers?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
            ),
        }).describe('Credit details to update'),
        'features?': type({
          'inbox?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of inboxes / Not required on ENTv2'),
          'landingPage?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of landing pages'),
          'salesUsers?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of sales and service users | only available in ENT-V2'),
          'users?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of multi-users'),
        }).describe('Features details to update'),
      }),
    ),
  putCorporateSubAccountsPlan: oc
    .route({
      method: 'PUT',
      path: '/corporate/subAccounts/plan',
      tags: ['Master account'],
      summary: 'Update sub-accounts plan',
      description:
        'This endpoint will update multiple sub-accounts plan. On the Corporate\nsolution new version v2, you can set an unlimited number of credits in your\nsub-organization. Please pass the value “-1" to set the consumable in\nunlimited mode.',
      successStatus: 202,
      successDescription: 'Request accepted',
    })
    .input(
      type({
        'credits?': type({
          'email?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
            ),
          'externalFeeds?': type('number').describe(
            'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
          ),
          'sms?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only'),
          'whatsapp?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
            ),
          'wpSubscribers?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
            ),
        }).describe('Credit details to update'),
        'features?': type({
          'landingPage?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of landing pages'),
          'salesUsers?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of sales and service users | only available in ENT-V2'),
          'users?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of multi-users'),
        }).describe('Features details to update'),
        'subAccountIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('List of sub-account ids'),
      }).describe('Details of the plan to be changed'),
    ),
  postCorporateUserInvitationSend: oc
    .route({
      method: 'POST',
      path: '/corporate/user/invitation/send',
      tags: ['Master account'],
      summary: 'Send invitation to an admin user',
      description:
        '`This endpoint allows you to invite a member to manage the Admin account\nFeatures and their respective permissions are as below: - `my_plan`:\n  - "all"\n- `api`:\n  - "none"\n- `user_management`:\n  - "all"\n- `app_management` | Not available in ENTv2:\n  - "all"\n- `sub_organization_groups`\n  - "create"\n  - "edit_delete"\n- `create_sub_organizations`\n  - "all"\n- `manage_sub_organizations`\n  - "all"\n- `analytics`\n  - "download_data"\n  - "create_alerts"\n  - "my_looks"\n  - "explore_create"\n- `security`\n  - "all"\n**Note**: - If `all_features_access: false` then only privileges are\nrequired otherwise if `true` then it\'s assumed that all permissions will be\nthere for the invited admin user.',
      successStatus: 201,
      successDescription: 'Invitation ID',
    })
    .input(
      type({
        all_features_access: type('true | false').describe('All access to the features'),
        email: type('string.email').describe('Email address for the organization'),
        'groupIds?': type(type('string').describe('Group Id')).array().describe('Ids of Group'),
        privileges: type(
          type({
            'feature?': type(
              "'my_plan' | 'api' | 'user_management' | 'app_management' | 'sub_organization_groups' | 'create_sub_organizations' | 'manage_sub_organizations' | 'analytics' | 'security'",
            ).describe('Feature name'),
            'permissions?': type(
              "'all' | 'none' | 'create' | 'edit_delete' | 'download_data' | 'create_alerts'",
            )
              .array()
              .describe('Permissions for a given feature'),
          }).describe('Privileges given to the user'),
        ).array(),
      }),
    )
    .output(type({ 'id?': 'string' })),
  putCorporateUserInvitationActionEmail: oc
    .route({
      method: 'PUT',
      path: '/corporate/user/invitation/{action}/{email}',
      tags: ['Master account'],
      summary: 'Resend / cancel admin user invitation',
      description:
        'This endpoint will allow the user to:\n- Resend an admin user invitation\n- Cancel an admin user invitation\n',
      successDescription: 'Response of the action performed',
    })
    .input(type({ action: type("'resend' | 'cancel'"), email: type('string') }))
    .output(type({ 'message?': type('string').describe('Action success message') })),
  deleteCorporateUserRevokeEmail: oc
    .route({
      method: 'DELETE',
      path: '/corporate/user/revoke/{email}',
      tags: ['Master account'],
      summary: 'Revoke an admin user',
      description: 'This endpoint allows to revoke/remove an invited member of your Admin\naccount',
      successStatus: 204,
      successDescription: 'User revoked',
    })
    .input(type({ email: type('string') })),
  getCorporateUserEmailPermissions: oc
    .route({
      method: 'GET',
      path: '/corporate/user/{email}/permissions',
      tags: ['Master account'],
      summary: 'Check admin user permissions',
      description: 'This endpoint will provide the list of admin user permissions',
      successDescription: "List of user's permissions",
    })
    .input(type({ email: type('string') }))
    .output(
      type({
        email: type('string').describe('Email address of the user.'),
        feature_access: type({
          'analytics?': type(type('string').describe('Permission details'))
            .array()
            .describe('Permission on analytics'),
          'api_keys?': type(type('string').describe('Permission details'))
            .array()
            .describe('Permission on api keys'),
          'apps_management?': type(type('string').describe('Permission details'))
            .array()
            .describe('Permission on apps management'),
          'create_sub_organizations?': type(type('string').describe('Permission details'))
            .array()
            .describe('Permission on create sub-accounts'),
          'manage_sub_organizations?': type(type('string').describe('Permission details'))
            .array()
            .describe('Permission on manage sub-accounts'),
          'my_plan?': type(type('string').describe('Permission details'))
            .array()
            .describe('Permission on my plan'),
          'sub_organization_groups?': type(type('string').describe('Permission details'))
            .array()
            .describe('Permission on groups'),
          'user_management?': type(type('string').describe('Permission details'))
            .array()
            .describe('Permission on user management'),
        }).describe('Granular feature permissions given to the user.'),
        groups: type(
          type({
            'id?': type('string').describe('group identifier'),
            'name?': type('string').describe('Group name'),
          }).describe('Groups details'),
        ).array(),
        status: type('string').describe('Status of the invited user.'),
      }).describe('Check admin user permissions'),
    ),
  putCorporateUserEmailPermissions: oc
    .route({
      method: 'PUT',
      path: '/corporate/user/{email}/permissions',
      tags: ['Master account'],
      summary: 'Change admin user permissions',
      description:
        'This endpoint will allow you to change the permissions of Admin users of\nyour Admin account',
      successStatus: 204,
      successDescription: 'User permissions has been modified',
    })
    .input(
      type({
        email: type('string'),
        all_features_access: type('true | false').describe('All access to the features'),
        privileges: type(
          type({
            'feature?': type(
              "'user_management' | 'api' | 'my_plan' | 'apps_management' | 'analytics' | 'sub_organization_groups' | 'create_sub_organizations' | 'manage_sub_organizations' | 'security'",
            ).describe('feature name'),
            'permissions?': type(
              "'all' | 'none' | 'create' | 'edit_delete' | 'create_alerts' | 'download_data' | 'my_looks' | 'explore_create'",
            )
              .array()
              .describe('Permission for the feature'),
          }).describe('Permission on features'),
        ).array(),
      }),
    ),
  getOrganizationActivities: oc
    .route({
      method: 'GET',
      path: '/organization/activities',
      tags: ['Account', 'Master account'],
      summary: 'Get user activity logs',
      description:
        'Retrieves user activity logs from your organization for security monitoring and audit compliance.\n\nUse this to:\n- Monitor user login activities and access patterns\n- Track account modifications and configuration changes\n- Generate security audit reports and compliance documentation\n- Investigate suspicious activities and unauthorized access\n- Monitor team member actions and account usage\n\nKey information returned:\n- Complete user activity details and timestamps\n- User identification (email, IP address, browser)\n- Action types and activity descriptions\n- Security-relevant events and access logs\n- Historical activity data for audit trails\n\nNote: Requires Enterprise plan for access to organization activity logs.',
      successDescription: 'list of user activity logs',
    })
    .input(
      type({
        'startDate?': type('string'),
        'endDate?': type('string'),
        'email?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'logs?': type(
          type({
            action: type('string').describe('Type of activity in the account.'),
            date: type('string').describe('Time of the activity.'),
            user_agent: type('string').describe(
              'Browser details of the user who performed the activity.',
            ),
            user_email: type('string').describe(
              'Email address of the user who performed activity in the\naccount.',
            ),
            user_ip: type('string').describe(
              'IP address of the user who performed activity in the\naccount.',
            ),
          }),
        )
          .array()
          .describe('Get user activity logs'),
      }),
    ),
  getOrganizationInvitedUsers: oc
    .route({
      method: 'GET',
      path: '/organization/invited/users',
      tags: ['User'],
      summary: 'Get the list of all your users',
      description:
        'Retrieves the list of all users associated with your organization, including both active and pending invited users. Each user entry includes their email address, owner status, current invitation status, and feature access levels for marketing, CRM, and conversations.',
      successDescription: 'list of all your users',
    })
    .output(
      type({
        'users?': type(
          type({
            email: type('string').describe('Email address of the user.'),
            feature_access: type({
              'conversations?': type('string').describe('Conversations features accessiblity.'),
              'crm?': type('string').describe('CRM features accessiblity.'),
              'marketing?': type('string').describe('Marketing features accessiblity.'),
            }).describe('Feature accessiblity given to the user.'),
            is_owner: type('string').describe(
              'Flag for indicating is user owner of the organization.',
            ),
            status: type('string').describe('Status of the invited user.'),
          }),
        )
          .array()
          .describe('Get invited users list'),
      }),
    ),
  putOrganizationUserInvitationRevokeEmail: oc
    .route({
      method: 'PUT',
      path: '/organization/user/invitation/revoke/{email}',
      tags: ['User'],
      summary: 'Revoke user permission',
      description:
        "Revokes all permissions for an invited user in the organization, effectively removing their access to the platform. If the user''s plan change generated credit notes, they are returned in the response for billing reconciliation.",
      successDescription: 'Credit note exists',
    })
    .input(type({ email: type('string') }))
    .output(
      type({
        'credit_notes?': type('string[]').describe('Credit note'),
        status: type('string').describe('Status of the API operation.'),
      }),
    ),
  postOrganizationUserInvitationSend: oc
    .route({
      method: 'POST',
      path: '/organization/user/invitation/send',
      tags: ['User'],
      summary: 'Send invitation to user',
      description:
        '`Feature` - A Feature represents a specific functionality like Email\ncampaign, Deals, Calls, Automations, etc. on Brevo. While inviting a user,\ndetermine which feature you want to manage access to. You must specify the\nfeature accurately to avoid errors. `Permission` - A Permission defines the\nlevel of access or control a user has over a specific feature. While\ninviting user, decide on the permission level required for the selected\nfeature. Make sure the chosen permission is related to the selected feature.\nFeatures and their respective permissions are as below: - `email_campaigns`:\n  - "create_edit_delete"\n  - "send_schedule_suspend"\n- `sms_campaigns`:\n  - "create_edit_delete"\n  - "send_schedule_suspend"\n- `contacts`:\n  - "view"\n  - "create_edit_delete"\n  - "import"\n  - "export"\n  - "list_and_attributes"\n  - "forms"\n- `templates`:\n  - "create_edit_delete"\n  - "activate_deactivate"\n- `workflows`:\n  - "create_edit_delete"\n  - "activate_deactivate_pause"\n  - "settings"\n- `landing_pages`:\n  - "all"\n- `transactional_emails`:\n  - "settings"\n  - "logs"\n- `smtp_api`:\n  - "smtp"\n  - "api_keys"\n  - "authorized_ips"\n- `user_management`:\n  - "all"\n- `sales_platform`:\n  - "create_edit_deals"\n  - "delete_deals"\n  - "manage_others_deals_tasks"\n  - "reports"\n  - "settings"\n- `phone`:\n  - "all"\n- `conversations`:\n  - "access"\n  - "assign"\n  - "configure"\n- `senders_domains_dedicated_ips`:\n  - "senders_management"\n  - "domains_management"\n  - "dedicated_ips_management"\n- `push_notifications`:\n  - "view"\n  - "create_edit_delete"\n  - "send"\n  - "settings"\n- `companies`:\n  - "manage_owned_companies"\n  - "manage_other_companies"\n  - "settings"\n**Note**: - If `all_features_access: false` then only privileges are\nrequired otherwise if `true` then it\'s assumed that all permissions will be\nthere for the invited user. - The availability of feature and its permission\ndepends on your current plan. Please select the features and permissions\naccordingly.',
      successDescription: 'Success',
    })
    .input(InviteuserSchema)
    .output(
      type({
        'invoice_id?': type('string').describe('Invoice id'),
        status: type('string').describe('Status of the API operation.'),
      }),
    ),
  putOrganizationUserInvitationActionEmail: oc
    .route({
      method: 'PUT',
      path: '/organization/user/invitation/{action}/{email}',
      tags: ['User'],
      summary: 'Resend / Cancel invitation',
      description:
        "Resends or cancels a pending invitation for a user in the organization, depending on the action path parameter. Use `resend` to send a new invitation email to the user, or `cancel` to revoke the pending invitation entirely and remove the user''s pending access.",
      successDescription: 'Success',
    })
    .input(type({ action: type("'resend' | 'cancel'"), email: type('string') }))
    .output(
      type({
        'credit_notes?': type('string[]').describe('Credit note'),
        status: type('string').describe('Status of the API operation.'),
      }),
    ),
  postOrganizationUserUpdatePermissions: oc
    .route({
      method: 'POST',
      path: '/organization/user/update/permissions',
      tags: ['User'],
      summary: 'Update permission for a user',
      description:
        '`Feature` - A Feature represents a specific functionality like Email\ncampaign, Deals, Calls, Automations, etc. on Brevo. While inviting a user,\ndetermine which feature you want to manage access to. You must specify the\nfeature accurately to avoid errors. `Permission` - A Permission defines the\nlevel of access or control a user has over a specific feature. While\ninviting user, decide on the permission level required for the selected\nfeature. Make sure the chosen permission is related to the selected feature.\nFeatures and their respective permissions are as below: - `email_campaigns`:\n  - "create_edit_delete"\n  - "send_schedule_suspend"\n- `sms_campaigns`:\n  - "create_edit_delete"\n  - "send_schedule_suspend"\n- `contacts`:\n  - "view"\n  - "create_edit_delete"\n  - "import"\n  - "export"\n  - "list_and_attributes"\n  - "forms"\n- `templates`:\n  - "create_edit_delete"\n  - "activate_deactivate"\n- `workflows`:\n  - "create_edit_delete"\n  - "activate_deactivate_pause"\n  - "settings"\n- `landing_pages`:\n  - "all"\n- `transactional_emails`:\n  - "settings"\n  - "logs"\n- `smtp_api`:\n  - "smtp"\n  - "api_keys"\n  - "authorized_ips"\n- `user_management`:\n  - "all"\n- `sales_platform`:\n  - "create_edit_deals"\n  - "delete_deals"\n  - "manage_others_deals_tasks"\n  - "reports"\n  - "settings"\n- `phone`:\n  - "all"\n- `conversations`:\n  - "access"\n  - "assign"\n  - "configure"\n- `senders_domains_dedicated_ips`:\n  - "senders_management"\n  - "domains_management"\n  - "dedicated_ips_management"\n- `push_notifications`:\n  - "view"\n  - "create_edit_delete"\n  - "send"\n  - "settings"\n- `companies`:\n  - "manage_owned_companies"\n  - "manage_other_companies"\n  - "settings"\n**Note**: - The privileges array remains the same as in the send invitation;\nthe user simply needs to provide the permissions that need to be updated. -\nThe availability of feature and its permission depends on your current plan.\nPlease select the features and permissions accordingly.',
      successDescription: 'Success',
    })
    .input(InviteuserSchema)
    .output(
      type({
        'credit_notes?': type('string[]').describe('Credit note'),
        'invoice_id?': type('string').describe('Invoice id'),
        status: type('string').describe('Status of the API operation.'),
      }),
    ),
  getOrganizationUserEmailPermissions: oc
    .route({
      method: 'GET',
      path: '/organization/user/{email}/permissions',
      tags: ['User'],
      summary: 'Check user permission',
      description:
        "Retrieves the granular feature-level permissions assigned to a specific user in the organization, identified by their email address. The response includes the user''s current status (active or pending) and a detailed list of privileges specifying which features and permission levels are granted.",
      successDescription: "list of all the user's permissions",
    })
    .input(type({ email: type('string') }))
    .output(
      type({
        email: type('string').describe('Email address of the user.'),
        privileges: type(type({ feature: 'string', permissions: 'string[]' }))
          .array()
          .describe('Granular feature permissions given to the user.'),
        status: type('string').describe('Status of the invited user.'),
      }).describe('Check user permission'),
    ),
  getProcesses: oc
    .route({
      method: 'GET',
      path: '/processes',
      tags: ['Process'],
      summary: 'Get background processes',
      description:
        'Retrieves a list of background processes from your Brevo account with filtering and pagination.\n\n**Use this to:**\n- Monitor background process activity and status\n- Track long-running operations and tasks\n- Find process IDs for detailed status checking\n- Review process history and performance\n- Identify failed or stuck processes for troubleshooting\n\n**Key information returned:**\n- Process details (ID, name, status)\n- Export download URLs for completed export processes\n- Import details with CSV report URLs for completed import processes\n- Total count of processes for pagination\n\n**Important considerations:**\n- Background processes handle long-running operations like imports and exports\n- Process status indicates current state (queued, processing, completed)\n- Export processes provide download URLs when completed\n- Import processes provide CSV report URLs with details about problematic records\n- Use pagination for accounts with many historical processes\n- Sort options available for creation order (ascending or descending)\n- Default limit is 10 results per page, maximum is 50\n',
      successDescription: 'Background processes retrieved successfully',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(
      type({
        count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Total number of processes available on your account'),
        processes: type(
          type({
            id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Unique identifier of the process'),
            name: type(
              "'IMPORTUSER' | 'SEARCH_EXPORT_USERS' | 'TRANS-CALC' | 'TRANS-GLOBAL-CALC' | 'CAMPAIGN_PROCESSING' | 'LIST_EXPORT' | 'CONTACT_EXPORT'",
            ).describe('Name/type of the process'),
            status: type("'queued' | 'processing' | 'completed' | 'failed' | 'cancelled'").describe(
              'Current status of the process',
            ),
            'info?': type({
              'import?': type({
                'invalid_emails?': type('string | null').describe(
                  'URL to CSV file containing invalid email addresses, or null if none',
                ),
                'duplicate_contact_id?': type('string | null').describe(
                  'URL to CSV file containing duplicate contact IDs, or null if none',
                ),
                'duplicate_ext_id?': type('string | null').describe(
                  'URL to CSV file containing duplicate external IDs, or null if none',
                ),
                'duplicate_email_id?': type('string | null').describe(
                  'URL to CSV file containing duplicate email IDs, or null if none',
                ),
                'duplicate_phone_id?': type('string | null').describe(
                  'URL to CSV file containing duplicate phone numbers, or null if none',
                ),
                'duplicate_whatsapp_id?': type('string | null').describe(
                  'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                ),
                'duplicate_landline_number_id?': type('string | null').describe(
                  'URL to CSV file containing duplicate landline numbers, or null if none',
                ),
              }).describe('Import process details with URLs to CSV reports'),
            }).describe(
              'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
            ),
            'export_url?': type('string.url').describe(
              'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
            ),
          }),
        )
          .array()
          .describe('List of background processes on your account'),
      }),
    ),
  getProcessesProcessId: oc
    .route({
      method: 'GET',
      path: '/processes/{processId}',
      tags: ['Process'],
      summary: 'Get process details',
      description:
        'Retrieves detailed information about a specific background process.\n\n**Use this to:**\n- Get detailed status of a specific process\n- Monitor process progress and completion\n- Download results from completed export processes\n- Check error details for failed processes\n- Track process execution times\n\n**Key information returned:**\n- Complete process details (ID, name, status)\n- Download URLs for completed export processes\n- Import details with CSV report URLs for completed import processes\n\n**Important considerations:**\n- Process ID must exist in your account and not be deleted\n- Completed export processes include download URLs\n- Completed import processes include CSV report URLs with details about problematic records\n- Different process types return different result structures\n',
      successDescription: 'Process information retrieved successfully',
    })
    .input(
      type({
        processId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unique identifier of the process'),
        name: type(
          "'IMPORTUSER' | 'SEARCH_EXPORT_USERS' | 'TRANS-CALC' | 'TRANS-GLOBAL-CALC' | 'CAMPAIGN_PROCESSING' | 'LIST_EXPORT' | 'CONTACT_EXPORT'",
        ).describe('Name/type of the process'),
        status: type("'queued' | 'processing' | 'completed' | 'failed' | 'cancelled'").describe(
          'Current status of the process',
        ),
        'info?': type({
          'import?': type({
            'invalid_emails?': type('string | null').describe(
              'URL to CSV file containing invalid email addresses, or null if none',
            ),
            'duplicate_contact_id?': type('string | null').describe(
              'URL to CSV file containing duplicate contact IDs, or null if none',
            ),
            'duplicate_ext_id?': type('string | null').describe(
              'URL to CSV file containing duplicate external IDs, or null if none',
            ),
            'duplicate_email_id?': type('string | null').describe(
              'URL to CSV file containing duplicate email IDs, or null if none',
            ),
            'duplicate_phone_id?': type('string | null').describe(
              'URL to CSV file containing duplicate phone numbers, or null if none',
            ),
            'duplicate_whatsapp_id?': type('string | null').describe(
              'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
            ),
            'duplicate_landline_number_id?': type('string | null').describe(
              'URL to CSV file containing duplicate landline numbers, or null if none',
            ),
          }).describe('Import process details with URLs to CSV reports'),
        }).describe(
          'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
        ),
        'export_url?': type('string.url').describe(
          'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
        ),
      }),
    ),
  getSenders: oc
    .route({
      method: 'GET',
      path: '/senders',
      tags: ['Senders'],
      summary: 'Get email senders',
      description:
        'Retrieves a list of all email senders from your Brevo account with optional filtering.\n\n**Use this to:**\n- Get all available senders for email campaign setup\n- Find sender details including ID, name, and email address\n- Filter senders by IP address for dedicated IP users\n- Filter senders by domain for domain-specific configurations\n- Monitor sender configuration and status\n\n**Key information returned:**\n- Sender details (ID, name, email address)\n- Sender status and verification information\n- Associated IP addresses and domains (for dedicated IP accounts)\n- Sender configuration settings\n\n**Important considerations:**\n- Standard accounts show empty IP arrays, dedicated IP accounts show IP assignments\n- Filtering by IP only available for accounts with dedicated IPs\n- Domain filtering helps organize senders by business units or brands\n- Sender status indicates if sender is active and ready for campaign use\n- Email verification required before sender can be used in campaigns\n',
      successDescription: 'List of senders retrieved successfully',
    })
    .input(type({ 'ip?': type('string'), 'domain?': type('string') }))
    .output(
      type({
        'senders?': type(
          type({
            active: type('boolean').describe(
              'Status of sender (true=activated, false=deactivated)',
            ),
            email: type('string.email').describe('From Email associated to the sender'),
            id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Id of the sender'),
            ips: type(
              type({
                domain: type('string').describe('Domain of the IP'),
                ip: type('string').describe('Dedicated IP available in your account'),
                weight: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('Weight of the IP for this sender'),
              }),
            )
              .array()
              .describe(
                'List of dedicated IP(s) available in the account. This\ndata is displayed only for dedicated IPs. For standard accounts,\nthis will be an empty array.',
              ),
            name: type('string').describe('From Name associated to the sender'),
          }),
        )
          .array()
          .describe('List of the senders available in your account'),
      }),
    ),
  postSenders: oc
    .route({
      method: 'POST',
      path: '/senders',
      tags: ['Senders'],
      summary: 'Create email sender',
      description:
        'Creates a new email sender in your Brevo account.\n\n**Use this to:**\n- Add new senders for email campaigns\n- Configure sender identity (name and email)\n- Associate dedicated IPs with the sender (for dedicated IP accounts)\n- Set up domain-based sender configurations\n\n**Key information returned:**\n- Created sender ID\n- DKIM and SPF configuration status\n- Success confirmation\n\n**Important considerations:**\n- Verification email sent to specified sender address\n- DKIM and SPF configuration affects deliverability\n- Dedicated IP accounts require IP association during creation\n- IP weights must sum to 100 when specified\n- Sender must be verified before use in campaigns\n',
      successStatus: 201,
      successDescription: 'Sender created successfully',
    })
    .input(
      type({
        email: type('string.email').describe(
          'From email to use for the sender. A verification email will be\nsent to this address.',
        ),
        'ips?': type(
          type({
            domain: type('string').describe('Domain of the IP'),
            ip: type('string').describe('Dedicated IP available in your account'),
            'weight?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
              .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
              .describe(
                "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
              ),
          }),
        )
          .array()
          .describe(
            '**Mandatory in case of dedicated IP**. IPs to associate to the\nsender. Not required for standard accounts.',
          ),
        name: type('string').describe('From Name to use for the sender'),
      }),
    )
    .output(
      type({
        'dkimError?': type('boolean').describe(
          'Status of DKIM configuration for the sender (true = DKIM not\nwell configured, false = DKIM well configured)',
        ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the Sender created'),
        'spfError?': type('boolean').describe(
          'Status of SPF configuration for the sender (true = SPF not\nwell configured, false = SPF well configured)',
        ),
      }),
    ),
  getSendersDomains: oc
    .route({
      method: 'GET',
      path: '/senders/domains',
      tags: ['Domains'],
      summary: 'Get the list of all sender domains',
      description:
        'Retrieves all domains associated with the account.\n\nUse this to:\n- List all domains\n- Verify domain existence\n- Check domain authentication and verification status\n- Monitor domain configuration and provider information\n- Review domain creation history and ownership\n\nKey information returned:\n- Domain details (ID, name, authentication status)\n- Verification and authentication states\n- Associated IP addresses and DNS providers\n- Creator information and creation timestamps\n- Pagination information for large domain lists',
      successDescription: 'List of domains retrieved successfully',
    })
    .output(
      type({
        domains: type(
          type({
            id: type('string').describe('Unique identifier of the domain'),
            domain_name: type('string').describe('Domain name'),
            authenticated: type('boolean').describe(
              'Status of domain authentication (true=authenticated,\nfalse=non authenticated)',
            ),
            verified: type('boolean').describe(
              'Status of domain verification (true=verified, false=non\nverified)',
            ),
            'ip?': type('string | null').describe(
              'Dedicated IP associated with domain (null if none)',
            ),
            provider: type('string').describe('DNS provider for the domain'),
            creator: type({
              id: type('string').describe("Creator's user ID"),
              email: type('string').describe("Creator's email address"),
              creationDate: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Domain creation date'),
            }).describe('Information about who created the domain'),
          }),
        )
          .array()
          .describe('List of the domains available in your account'),
        count: type('number.integer').describe('Total number of domains'),
        current_page: type('number.integer').describe('Current page number'),
        total_pages: type('number.integer').describe('Total number of pages'),
      }),
    ),
  postSendersDomains: oc
    .route({
      method: 'POST',
      path: '/senders/domains',
      tags: ['Domains'],
      summary: 'Create a new sender domain',
      description:
        'Creates a new domain in Brevo.\n\nUse this to:\n- Add new domains for sending emails\n- Set up domain authentication for better deliverability\n- Configure DNS records for email authentication\n- Establish domain-based sender identities\n\nKey information returned:\n- Created domain ID and configuration\n- Required DNS records for authentication\n- Domain provider detection results\n- Setup instructions and next steps',
      successDescription: 'Domain created successfully',
    })
    .input(
      type({
        name: type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ).describe('Domain name to be added'),
      }),
    )
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the Domain created'),
        domain_name: type('string').describe('Domain name'),
        'domain_provider?': type('string').describe('Detected domain provider'),
        message: type('string').describe('Success message with next steps'),
        'dns_records?': type({
          brevo_code: type({
            host_name: type('string').describe('DNS record hostname'),
            type: type('string').describe('DNS record type'),
            value: type('string').describe('DNS record value'),
            status: type('boolean').describe('Whether the record is properly configured'),
          }).describe('Brevo verification code record'),
          dkim_record: type({
            host_name: type('string').describe('DNS record hostname'),
            type: type('string').describe('DNS record type'),
            value: type('string').describe('DNS record value'),
            status: type('boolean').describe('Whether the record is properly configured'),
          }).describe('DKIM authentication record'),
          dmarc_record: type({
            host_name: type('string').describe('DNS record hostname'),
            type: type('string').describe('DNS record type'),
            value: type('string').describe('DNS record value'),
            status: type('boolean').describe('Whether the record is properly configured'),
          }).describe('DMARC policy record'),
        }).describe('DNS records required for domain authentication'),
      }),
    ),
  getSendersDomainsDomainName: oc
    .route({
      method: 'GET',
      path: '/senders/domains/{domainName}',
      tags: ['Domains'],
      summary: 'Get a sender domain configuration',
      description:
        'Retrieves configuration of a specific domain, to know if the domain is valid or not.\n\nUse this to:\n- Check domain configuration\n- Validate a domain configuration\n- Monitor DNS record status\n- Troubleshoot authentication issues\n\nKey information returned:\n- Domain verification and authentication status\n- DNS records configuration and validation status\n- Detailed authentication requirements',
      successDescription: 'Domain configuration retrieved successfully',
    })
    .input(type({ domainName: type('string') }))
    .output(
      type({
        domain: type('string').describe('Domain name'),
        verified: type('boolean').describe(
          'Status of domain verification (true=verified, false=non\nverified)',
        ),
        authenticated: type('boolean').describe(
          'Status of domain authentication (true=authenticated, false=non\nauthenticated)',
        ),
        dns_records: type({
          brevo_code: type({
            host_name: type('string').describe('DNS record hostname'),
            type: type('string').describe('DNS record type'),
            value: type('string').describe('DNS record value'),
            status: type('boolean').describe('Whether the record is properly configured'),
          }).describe('Brevo verification code record'),
          dkim_record: type({
            host_name: type('string').describe('DNS record hostname'),
            type: type('string').describe('DNS record type'),
            value: type('string').describe('DNS record value'),
            status: type('boolean').describe('Whether the record is properly configured'),
          }).describe('DKIM authentication record'),
          dmarc_record: type({
            host_name: type('string').describe('DNS record hostname'),
            type: type('string').describe('DNS record type'),
            value: type('string').describe('DNS record value'),
            status: type('boolean').describe('Whether the record is properly configured'),
          }).describe('DMARC policy record'),
        }).describe('DNS records configuration and status'),
      }),
    ),
  deleteSendersDomainsDomainName: oc
    .route({
      method: 'DELETE',
      path: '/senders/domains/{domainName}',
      tags: ['Domains'],
      summary: 'Delete a sender domain',
      description:
        'Deletes a domain from Brevo.\n\nUse this to:\n- Remove existing domains\n- Clean up unused domain configurations\n- Remove test domains\n\nKey information returned:\n- Success confirmation message',
      successDescription: 'Domain deleted successfully',
    })
    .input(type({ domainName: type('string') })),
  putSendersDomainsDomainNameAuthenticate: oc
    .route({
      method: 'PUT',
      path: '/senders/domains/{domainName}/authenticate',
      tags: ['Domains'],
      summary: 'Authenticate a sender domain',
      description:
        'Authenticates a specific domain.\n\nUse this to:\n- Authenticate a domain\n- Verify DNS record configuration\n- Complete domain setup for sending\n- Enable domain for email authentication\n\nKey information returned:\n- Authentication success confirmation\n- Domain readiness status for email sending',
      successDescription: 'Domain authenticated successfully',
    })
    .input(type({ domainName: type('string') }))
    .output(
      type({
        domain_name: type('string').describe('Domain name that was authenticated'),
        message: type('string').describe('Success message confirming authentication'),
      }),
    ),
  getSendersIps: oc
    .route({
      method: 'GET',
      path: '/senders/ips',
      tags: ['Senders'],
      summary: 'Get all the dedicated IPs for your account',
      description:
        'Retrieves all dedicated IPs associated with your Brevo account.\n\nUse this to:\n- List all your dedicated IPs\n- Check the status of your dedicated IPs (active/inactive)\n- Find IP addresses and associated domains for configuration purposes\n- Monitor your IP reputation and deliverability\n- Verify available IPs for sender configuration\n\nKey information returned:\n- IP ID and address\n- Associated domain\n- Active status\n- IP configuration details',
      successDescription: 'List of dedicated IPs retrieved successfully',
    })
    .output(
      type({
        ips: type(
          type({
            id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the dedicated IP'),
            active: type('boolean').describe('Status of the IP (true=active, false=inactive)'),
            domain: type('string').describe('Domain associated to the IP'),
            ip: type('string').describe('Dedicated IP address'),
          }),
        )
          .array()
          .describe(
            'Dedicated IP(s) available on your account. Returns empty array\nfor standard accounts without dedicated IPs.',
          ),
      }),
    ),
  putSendersSenderId: oc
    .route({
      method: 'PUT',
      path: '/senders/{senderId}',
      tags: ['Senders'],
      summary: 'Update a sender',
      description:
        "Updates an existing email sender's configuration.\n\nUse this to:\n- Modify sender display name or email address\n- Update dedicated IP associations\n- Change sender configuration settings\n- Correct sender information\n\nKey information returned:\n- Success confirmation\n- Updated sender details",
      successStatus: 204,
      successDescription: 'Sender updated successfully',
    })
    .input(
      type({
        senderId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'email?': type('string.email').describe('From Email to update the sender'),
        'ips?': type(
          type({
            domain: type('string').describe('Domain of the IP'),
            ip: type('string').describe('Dedicated IP available in your account'),
            'weight?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
              .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
              .describe(
                "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
              ),
          }),
        )
          .array()
          .describe(
            '**Only in case of dedicated IP**. IPs to associate to the\nsender. If passed, will replace all the existing IPs. Not required for standard accounts.',
          ),
        'name?': type('string').describe('From Name to update the sender'),
      }),
    ),
  deleteSendersSenderId: oc
    .route({
      method: 'DELETE',
      path: '/senders/{senderId}',
      tags: ['Senders'],
      summary: 'Delete a sender',
      description:
        'Deletes an email sender from your Brevo account.\n\nUse this to:\n- Remove senders that are no longer needed\n- Clean up sender configurations\n- Remove duplicate or test senders\n\nKey information returned:\n- Success confirmation message',
      successStatus: 204,
      successDescription: 'Sender deleted successfully',
    })
    .input(
      type({
        senderId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSendersSenderIdIps: oc
    .route({
      method: 'GET',
      path: '/senders/{senderId}/ips',
      tags: ['Senders'],
      summary: 'Get all the dedicated IPs for a specific sender',
      description:
        'Retrieves the dedicated IPs associated with a specific sender.\n\nUse this to:\n- Check IP configuration for a sender\n- Verify dedicated IP associations\n- Get IP details for troubleshooting\n- Monitor sender IP configuration\n\nKey information returned:\n- List of associated dedicated IPs\n- IP addresses and domain configurations\n- IP status and settings',
      successDescription: 'List of dedicated IPs retrieved successfully',
    })
    .input(
      type({
        senderId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        ips: type(
          type({
            domain: type('string').describe('Domain associated to the IP'),
            id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the dedicated IP'),
            ip: type('string').describe('Dedicated IP address'),
            weight: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Weight of the IP for this sender'),
          }),
        )
          .array()
          .describe(
            'Dedicated IP(s) linked to a sender. Returns empty array for standard accounts\nwithout dedicated IPs.',
          ),
      }),
    ),
  putSendersSenderIdValidate: oc
    .route({
      method: 'PUT',
      path: '/senders/{senderId}/validate',
      tags: ['Senders'],
      summary: 'Validate a sender using OTP',
      description:
        'Validates a sender using the OTP (One-Time Password) received via email.\n\nUse this to:\n- Complete sender verification process\n- Activate a newly created sender\n- Verify ownership of the sender email address\n- Enable the sender for use in email campaigns\n\nKey information returned:\n- Success confirmation of sender verification\n- Sender activation status',
      successStatus: 204,
      successDescription: 'Sender verified successfully',
    })
    .input(
      type({
        senderId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        otp: type('number.integer >= 100000 & number.integer <= 999999').describe(
          '6 digit OTP received on email',
        ),
      }),
    ),
  getWebhooks: oc
    .route({
      method: 'GET',
      path: '/webhooks',
      tags: ['Webhooks'],
      summary: 'Get all webhooks',
      description:
        'Retrieves all webhooks from your Brevo account with filtering and sorting options.\n\nUse this to:\n- Monitor webhook configurations and event handling\n- List webhooks by type (transactional, marketing, inbound)\n- Review webhook endpoints and authentication\n- Track webhook creation and modification history\n- Audit webhook event subscriptions\n\nKey information returned:\n- Complete webhook details and configuration\n- Event types and channel subscriptions\n- Authentication and security settings\n- Webhook URLs and custom headers\n- Creation and modification timestamps',
      successDescription: 'Webhooks informations',
    })
    .input(
      type({
        'type?': type("'marketing' | 'transactional' | 'inbound'"),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(type({ webhooks: type(GetWebhookSchema).array() })),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks',
      tags: ['Webhooks'],
      summary: 'Create a webhook',
      description:
        'Creates a new webhook to receive real-time notifications for specified events.\n\nUse this to:\n- Set up event notifications for transactional or marketing emails\n- Configure webhook endpoints for campaign tracking\n- Enable real-time monitoring of email delivery status\n- Subscribe to contact list changes and updates\n- Implement custom event handling and automation\n\nKey information returned:\n- Created webhook ID and configuration\n- Success confirmation and setup details',
      successStatus: 201,
      successDescription: 'successfully created',
    })
    .input(
      type({
        'auth?': type({
          'token?': type('string').describe('Webhook authentication token'),
          'type?': type('string').describe('Type of authentication'),
        }).describe('Add authentication on webhook url'),
        'batched?': type('boolean').describe('To send batched webhooks'),
        'channel?': type("'email' | 'sms'").describe('Channel of the webhook'),
        'description?': type('string').describe('Description of the webhook'),
        'domain?': type('string').describe(
          'Inbound domain of webhook, required in case of event type\n`inbound`',
        ),
        'events?': type(
          type.enumerated(
            'sent',
            'hardBounce',
            'softBounce',
            'blocked',
            'spam',
            'delivered',
            'request',
            'click',
            'invalid',
            'deferred',
            'opened',
            'uniqueOpened',
            'unsubscribed',
            'listAddition',
            'contactUpdated',
            'contactDeleted',
            'inboundEmailProcessed',
            'reply',
          ),
        )
          .array()
          .describe(
            'Events triggering the webhook. Required for transactional and\nmarketing types, optional for inbound type (defaults to\n`inboundEmailProcessed`). Possible values for **Transactional**\ntype webhook: `sent` OR `request`, `delivered`, `hardBounce`,\n`softBounce`, `blocked`, `spam`, `invalid`, `deferred`, `click`,\n`opened`, `uniqueOpened` and `unsubscribed`. Possible values for\n**Marketing** type webhook: `spam`, `opened`, `click`,\n`hardBounce`, `softBounce`, `unsubscribed`, `listAddition`,\n`delivered`, `contactUpdated` & `contactDeleted`. Possible values\nfor **Inbound** type webhook: `inboundEmailProcessed`.',
          ),
        'headers?': type(
          type({
            'key?': type('string').describe('Header key name'),
            'value?': type('string').describe('Header value'),
          }),
        )
          .array()
          .describe('Custom headers to be send with webhooks'),
        'type?': type("'transactional' | 'marketing' | 'inbound'").describe('Type of the webhook'),
        url: type('string.url').describe('URL of the webhook'),
      }),
    )
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the object created'),
      }),
    ),
  postWebhooksExport: oc
    .route({
      method: 'POST',
      path: '/webhooks/export',
      tags: ['Webhooks'],
      summary: 'Export webhook event history as CSV file',
      description:
        '<Note>This is an enterprise feature.\n\nTo have it activated please send us a request and we will activate it for your account.</Note>\n\nExports webhook event history to CSV format for analysis and reporting.\n\nUse this to:\n- Generate comprehensive webhook event reports\n- Analyze webhook delivery patterns and success rates\n- Export event data for external analysis tools\n- Create historical reports for compliance and auditing\n- Track webhook performance and reliability metrics\n\nKey information returned:\n- Process ID for tracking export completion\n- CSV file will be delivered to specified webhook URL',
      successStatus: 202,
      successDescription: 'process id created',
    })
    .input(
      type({
        'days?': type('number.integer').describe(
          "Number of days in the past including today (positive\ninteger). _Not compatible with 'startDate' and 'endDate'_",
        ),
        'email?': type('string').describe('Filter the history for a specific email'),
        'endDate?': type('string').describe(
          'Mandatory if startDate is used. Ending date of the report\n(YYYY-MM-DD). Must be greater than equal to startDate',
        ),
        event: type
          .enumerated(
            'invalid_parameter',
            'missing_parameter',
            'hardBounce',
            'softBounce',
            'delivered',
            'spam',
            'request',
            'opened',
            'click',
            'invalid',
            'deferred',
            'blocked',
            'unsubscribed',
            'error',
            'uniqueOpened',
            'loadedByProxy',
            'allEvents',
          )
          .describe('Filter the history for a specific event type'),
        'messageId?': type('string').describe(
          'Filter the history for a specific message id. Applicable\nonly for transactional webhooks.',
        ),
        notifyURL: type('string').describe('Webhook URL to receive CSV file link'),
        'sort?': type('string').describe('Sorting order of records (asc or desc)'),
        'startDate?': type('string').describe(
          'Mandatory if endDate is used. Starting date of the history\n(YYYY-MM-DD). Must be lower than equal to endDate',
        ),
        type: type("'transactional' | 'marketing'").describe(
          'Filter the history based on webhook type',
        ),
        'webhookId?': type('number.integer').describe(
          'Filter the history for a specific webhook id',
        ),
      }),
    )
    .output(
      type({
        processId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the process created'),
      }),
    ),
  getWebhooksWebhookId: oc
    .route({
      method: 'GET',
      path: '/webhooks/{webhookId}',
      tags: ['Webhooks'],
      summary: 'Get a webhook details',
      description:
        'Retrieves detailed information about a specific webhook configuration.\n\nUse this to:\n- Get complete webhook configuration and settings\n- Check webhook event subscriptions and triggers\n- Review authentication and security settings\n- Verify webhook URL and custom headers\n- Access webhook creation and modification history\n\nKey information returned:\n- Complete webhook details and configuration\n- Event types and channel subscriptions\n- Authentication credentials and methods\n- Custom headers and request settings\n- Webhook status and activity information',
      successDescription: 'Webhook informations',
    })
    .input(
      type({
        webhookId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GetWebhookSchema),
  putWebhooksWebhookId: oc
    .route({
      method: 'PUT',
      path: '/webhooks/{webhookId}',
      tags: ['Webhooks'],
      summary: 'Update a webhook',
      description:
        'Updates an existing webhook configuration and event subscriptions.\n\nUse this to:\n- Modify webhook event subscriptions and triggers\n- Update webhook URL and endpoint configuration\n- Change authentication settings and credentials\n- Adjust custom headers and request parameters\n- Enable or disable specific webhook events\n\nKey information returned:\n- Success confirmation of webhook updates',
      successStatus: 204,
      successDescription: 'Webhook updated',
    })
    .input(
      type({
        webhookId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'auth?': type({
          'token?': type('string').describe('Webhook authentication token'),
          'type?': type('string').describe('Type of authentication'),
        }).describe('Add authentication on webhook url'),
        'batched?': type('boolean').describe('To send batched webhooks'),
        'description?': type('string').describe('Description of the webhook'),
        'domain?': type('string').describe(
          'Inbound domain of webhook, used in case of event type `inbound`',
        ),
        'events?': type(
          type.enumerated(
            'sent',
            'hardBounce',
            'softBounce',
            'blocked',
            'spam',
            'delivered',
            'request',
            'click',
            'invalid',
            'deferred',
            'opened',
            'uniqueOpened',
            'unsubscribed',
            'listAddition',
            'contactUpdated',
            'contactDeleted',
            'inboundEmailProcessed',
            'reply',
          ),
        )
          .array()
          .describe(
            '- Events triggering the webhook. Possible values for\n**Transactional** type webhook: #### `sent` OR `request`,\n`delivered`, `hardBounce`, `softBounce`, `blocked`, `spam`,\n`invalid`, `deferred`, `click`, `opened`, `uniqueOpened` and\n`unsubscribed` - Possible values for **Marketing** type webhook:\n#### `spam`, `opened`, `click`, `hardBounce`, `softBounce`,\n`unsubscribed`, `listAddition` & `delivered` - Possible values\nfor **Inbound** type webhook: #### `inboundEmailProcessed`\n#### `reply`',
          ),
        'headers?': type(
          type({
            'key?': type('string').describe('Header key name'),
            'value?': type('string').describe('Header value'),
          }),
        )
          .array()
          .describe('Custom headers to be send with webhooks'),
        'url?': type('string.url').describe('URL of the webhook'),
      }),
    ),
  deleteWebhooksWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{webhookId}',
      tags: ['Webhooks'],
      summary: 'Delete a webhook',
      description:
        'Permanently deletes a webhook and stops all event notifications.\n\nUse this to:\n- Remove unused or obsolete webhook configurations\n- Clean up webhook endpoints and subscriptions\n- Stop event notifications to specific URLs\n- Maintain organized webhook management\n\nKey information returned:\n- Success confirmation of webhook deletion',
      successStatus: 204,
      successDescription: 'Webhook deleted',
    })
    .input(
      type({
        webhookId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getFeeds: oc
    .route({
      method: 'GET',
      path: '/feeds',
      tags: ['External Feeds'],
      summary: 'Get all external feeds',
      description:
        'Retrieves all external feeds from your Brevo account with filtering and pagination.\n\n**Use this to:**\n- Get an overview of all external data feeds\n- Find feeds by name using search functionality\n- Filter feeds by creation date range\n- Browse feeds by authentication type\n- Monitor feed library organization and usage\n\n**Key information returned:**\n- Feed details (UUID, name, URL, authentication type)\n- Feed configuration and settings\n- Creation and modification timestamps\n- Feed status and error information\n- Authentication and header configurations\n\n**Important considerations:**\n- External feeds enable dynamic content in email campaigns\n- Feeds must be accessible from Brevo servers\n- Authentication credentials are securely stored\n- Feed performance affects campaign delivery\n- Use pagination for accounts with many feeds\n- Date range filtering limited to 30 days maximum\n- Search functionality works on feed name matching\n- Internal feeds are system-managed and cannot be modified\n',
      successDescription: 'External feeds retrieved successfully',
    })
    .input(
      type({
        'search?': type('string'),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'sort?': type("'asc' | 'desc'"),
        'authType?': type("'basic' | 'token' | 'noAuth'"),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        count: type('number.integer').describe('Total number of feeds'),
        feeds: type(
          type({
            id: type('string.uuid.v4').describe('Unique identifier of the feed'),
            name: type('string').describe('Name of the feed'),
            url: type('string.url').describe('URL of the external data source'),
            authType: type("'basic' | 'token' | 'noAuth'").describe(
              'Authentication type for accessing the feed',
            ),
            'username?': type('string').describe(
              "Username for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
            ),
            'password?': type('string').describe(
              "Password for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
            ),
            'token?': type('string').describe(
              "Token for token-based authentication. Only returned when authType is 'token'. Excluded when authType is 'basic' or 'noAuth'.",
            ),
            maxRetries: type('number.integer >= 1 & number.integer <= 5').describe(
              'Maximum number of retry attempts for failed requests',
            ),
            cache: type('boolean').describe('Whether to cache the feed response'),
            'headers?': type(
              type(
                type({
                  name: type('string').describe('Header name'),
                  value: type('string').describe('Header value'),
                }),
              ).array(),
            )
              .or('null')
              .describe('Custom HTTP headers for the feed request'),
            createdAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Feed creation timestamp'),
            modifiedAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Feed last modification timestamp'),
          }),
        )
          .array()
          .describe('List of external feeds'),
      }),
    ),
  postFeeds: oc
    .route({
      method: 'POST',
      path: '/feeds',
      tags: ['External Feeds'],
      summary: 'Create external feed',
      description:
        'Creates a new external feed for dynamic content in email campaigns.\n\n**Use this to:**\n- Set up external data sources for dynamic content\n- Configure authentication for protected feeds\n- Enable real-time content updates in campaigns\n- Establish connections to product catalogs, blogs, or APIs\n\n**Key information returned:**\n- Created feed UUID for reference in campaigns\n- Success confirmation\n\n**Important considerations:**\n- Feed URL must be accessible from Brevo infrastructure\n- Authentication credentials are securely encrypted\n- Test feed accessibility before campaign use\n- Consider feed response time for campaign performance\n- Monitor feed reliability and uptime\n- Use caching for frequently accessed feeds\n- Maximum 5 retry attempts allowed for failed requests\n- Custom headers support for API integration requirements\n',
      successStatus: 201,
      successDescription: 'External feed created successfully',
    })
    .input(
      type({
        name: type('string').describe('Name of the feed'),
        url: type('string.url').describe('URL of the external data source'),
        'authType?': type("'basic' | 'token' | 'noAuth'").describe(
          'Authentication type for accessing the feed',
        ),
        'username?': type('string').describe(
          "Username for basic authentication (required if authType is 'basic')",
        ),
        'password?': type('string').describe(
          "Password for basic authentication (required if authType is 'basic')",
        ),
        'token?': type('string').describe(
          "Token for token-based authentication (required if authType is 'token')",
        ),
        'maxRetries?': type('number.integer >= 1 & number.integer <= 5').describe(
          'Maximum number of retry attempts for failed requests',
        ),
        'cache?': type('boolean').describe('Whether to cache the feed response'),
        'headers?': type(
          type({
            name: type('string').describe('Header name'),
            value: type('string').describe('Header value'),
          }),
        )
          .array()
          .describe('Custom HTTP headers for the feed request'),
      }),
    )
    .output(type({ id: type('string.uuid.v4').describe('UUID of the created feed') })),
  getFeedsUuid: oc
    .route({
      method: 'GET',
      path: '/feeds/{uuid}',
      tags: ['External Feeds'],
      summary: 'Get external feed details',
      description:
        'Retrieves details of a specific external feed by its UUID.\n\n**Use this to:**\n- Get complete configuration of an external feed\n- Check feed authentication settings\n- Review feed personalization options\n- Verify feed URL and parameters\n- Monitor feed modification history\n\n**Key information returned:**\n- Complete feed configuration and settings\n- Authentication credentials and headers\n- Personalization and fallback settings\n- Creation and modification timestamps\n- Cache and retry configurations\n\n**Important considerations:**\n- UUID must exist in your account\n- Provides complete feed information for troubleshooting\n- Essential before making modifications\n- Shows current feed health status\n- Useful for debugging feed issues\n',
      successDescription: 'External feed details retrieved successfully',
    })
    .input(type({ uuid: type('string.uuid.v4') }))
    .output(
      type({
        id: type('string.uuid.v4').describe('Unique identifier of the feed'),
        name: type('string').describe('Name of the feed'),
        url: type('string.url').describe('URL of the external data source'),
        authType: type("'basic' | 'token' | 'noAuth'").describe(
          'Authentication type for accessing the feed',
        ),
        'username?': type('string | null').describe(
          "Username for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
        ),
        'password?': type('string | null').describe(
          "Password for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
        ),
        'token?': type('string | null').describe(
          "Token for token-based authentication. Only returned when authType is 'token'. Excluded from response when authType is 'basic' or 'noAuth'.",
        ),
        'headers?': type(
          type(
            type({
              name: type('string').describe('Header name'),
              value: type('string').describe('Header value'),
            }),
          ).array(),
        )
          .or('null')
          .describe('Custom HTTP headers for the feed request'),
        maxRetries: type('number.integer >= 1 & number.integer <= 5').describe(
          'Maximum number of retry attempts for failed requests',
        ),
        cache: type('boolean').describe('Whether to cache the feed response'),
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Feed creation timestamp'),
        modifiedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Feed last modification timestamp'),
      }),
    ),
  putFeedsUuid: oc
    .route({
      method: 'PUT',
      path: '/feeds/{uuid}',
      tags: ['External Feeds'],
      summary: 'Update external feed',
      description:
        'Updates configuration of an existing external feed.\n\n**Use this to:**\n- Update feed URLs when data sources change\n- Modify authentication credentials\n- Change cache and retry settings\n- Update custom headers\n- Rename feeds for better organization\n\n**Key information returned:**\n- Success confirmation message\n\n**Important considerations:**\n- Only provided fields will be updated\n- Feed UUID must exist in your account\n- Authentication changes require verification\n- URL changes should be tested before campaign use\n- Monitor campaigns using this feed after updates\n',
      successStatus: 204,
      successDescription: 'External feed updated successfully',
    })
    .input(
      type({
        uuid: type('string.uuid.v4'),
        'name?': type('string').describe('Name of the feed'),
        'url?': type('string.url').describe('URL of the external data source'),
        'authType?': type("'basic' | 'token' | 'noAuth'").describe(
          'Authentication type for accessing the feed',
        ),
        'username?': type('string').describe('Username for basic authentication'),
        'password?': type('string').describe('Password for basic authentication'),
        'token?': type('string').describe('Token for token-based authentication'),
        'headers?': type(
          type({
            name: type('string').describe('Header name'),
            value: type('string').describe('Header value'),
          }),
        )
          .array()
          .describe('Custom HTTP headers for the feed request'),
        'maxRetries?': type('number.integer >= 1 & number.integer <= 5').describe(
          'Maximum number of retry attempts for failed requests',
        ),
        'cache?': type('boolean').describe('Whether to cache the feed response'),
      }),
    ),
  deleteFeedsUuid: oc
    .route({
      method: 'DELETE',
      path: '/feeds/{uuid}',
      tags: ['External Feeds'],
      summary: 'Delete external feed',
      description:
        'Deletes an external feed from your Brevo account.\n\n**Use this to:**\n- Remove external feeds that are no longer needed\n- Clean up unused data sources\n- Remove test or outdated feeds\n- Maintain organized feed library\n\n**Key information returned:**\n- Success confirmation message\n\n**Important considerations:**\n- This action is PERMANENT and cannot be undone\n- Feed configuration and history will be lost\n- Check if feed is used in active campaigns before deletion\n- Remove feed references from email templates\n- Consider deactivating instead of deleting if unsure\n',
      successStatus: 204,
      successDescription: 'External feed deleted successfully',
    })
    .input(type({ uuid: type('string.uuid.v4') })),
  postObjectsObjectTypeBatchUpsert: oc
    .route({
      method: 'POST',
      path: '/objects/{object_type}/batch/upsert',
      tags: ['Custom Objects'],
      summary: 'Create/Update object records in bulk',
      description:
        '<Note title="Enterprise access only">Custom objects are only available to Enterprise plans.\nThis feature is in beta. These are subject to change.</Note>\nPerforms bulk create or update (upsert) operations for object records in a single asynchronous request. This endpoint is optimized for high-volume data imports and synchronization scenarios.\n\n**How Upsert Works:**\n- **Create**: Omit `identifiers`, or provide only `ext_id` (if it doesn\'t already exist). A new record is created with a Brevo-generated `id`.\n- **Update**: Provide `id` (Brevo internal ID) or an `ext_id` that already exists. The matching record is updated with the new attribute values.\n- **Important:** `id` is for **updates only**. Providing an `id` that does not belong to an existing record will fail during async processing (the HTTP response will still be 202, but the record will be rejected in the background). To create a new record with a stable external reference, use `ext_id` instead.\n\n**Request Structure:**\nEach object record in the `records` array can include:\n- `identifiers`: Either `id` (internal Brevo ID) or `ext_id` (your external system ID) — required for updates. **Note:** use `id` (singular), not `ids`.\n- `attributes`: Key-value pairs where each key is the attribute **key** (e.g., `company_name`), not the attribute label (e.g., "Company Name").\n- `associations`: Controls linking and unlinking of associated records (optional). Each entry specifies:\n    - `object_type`: The type of the associated object\n    - `action`: `link` (default) to create the association, or `unlink` to remove it\n    - `records`: The associated records to link or unlink (each identified by `ext_id` or `id`)\n    - **Unlink is idempotent** — unlinking a non-existing association is a no-op (no error returned)\n    - `link` and `unlink` actions can be submitted for the same `object_type` in a single record entry\n    - Both associated records must already exist before a link can be created\n\n> **Common mistake:** Passing the attribute **label** (the display name you see in the UI) instead of the attribute **key** will cause the attribute to be silently ignored and the record may not be created as expected.\n\n**Asynchronous Processing:**\n- Returns immediately with a `processId` (HTTP 202 Accepted)\n- Use the processId to track status via the Get process API\n\n**API and Schema Limitations:**\n- Max 1000 object records per request\n- Max request body size: 1 MB\n- Max 500 attributes per object record (matches the schema limit of 500 attributes per object)\n- Unknown attribute keys are silently ignored (no error, no attribute creation)\n- Max 10 association records per associated object-type in each record of the request. If you need more, send multiple requests.\n\n**Important Behaviors:**\n- The object schema must be created before upserting records\n- Unknown attribute keys are silently ignored (no error, no creation)\n- Both associated object records must already exist before creating a link association\n- Unlink operations are idempotent: attempting to unlink a non-existing association returns success\n- `link` and `unlink` actions can be submitted for the same `object_type` in a single record entry\n- Contact objects cannot be created via this endpoint\n- For `category` and `multiple_category` attributes, pass the option **key** as the value (not the option label or option ID).\n- The `id` identifier (internal Brevo ID) can only be used for **updating** existing records. To create new records, either omit identifiers (Brevo auto-generates an ID) or provide an `ext_id`.\n\n**Errors:**\n- Make sure both object records exist before associating them, else the API will return an error.\n- This route does not create objects. The object where the object records are upserted by this API must be created already else the API will return an error "invalid object type".',
      successStatus: 202,
      successDescription: 'Batch request accepted for processing of upsert object records.',
    })
    .input(
      type({
        object_type: type('string'),
        records: type(
          type(
            type({
              'associations?': type(
                type(
                  type({
                    object_type: type('string').describe('Type of the associated object'),
                    'action?': type("'link' | 'unlink'").describe(
                      'Action to perform on the association. - `link`: Create association between records (default if not provided) - `unlink`: Remove association between records. Idempotent — unlinking a non-existing association is a no-op success.\n',
                    ),
                    records: type(
                      type(
                        type({
                          'identifiers?': type({
                            'ext_id?': type('string').describe(
                              'External ID of the associated record in your system.',
                            ),
                            'id?': type('number.integer').describe(
                              'Internal ID of the associated object record generated by Brevo.',
                            ),
                          }).describe(
                            'Identifiers for the associated object record. Provide either `ext_id` or `id`.',
                          ),
                        }),
                      ).array(),
                    ).and(type('1 <= unknown[] <= 100')),
                  }),
                ).array(),
              )
                .and(type('0 <= unknown[] <= 10'))
                .describe(
                  'List of associations for the object record. Maximum 20 total entries allowed, with a maximum of 10 link actions and 10 unlink actions. Each entry specifies an object_type and an action (link or unlink). Unlink is idempotent — removing a non-existing association does not return an error. Both associated records must already exist before creating a link.\n',
                ),
              'attributes?': type({}).describe(
                'Key-value pairs of attribute data for the object record. Each key must be the attribute **key** (e.g., `company_name`, `engine_type`), not the attribute label (e.g., "Company Name", "Engine Type"). Only attributes that already exist in the object schema will be accepted — unknown keys are silently ignored. Minimum 1 attribute is required.\n\nFor `category` or `multiple_category` attributes, set the value to the option **key** (not the option label or option ID). You can find available option keys in the `options` array returned by the GET attributes endpoint, or in the frontend under each attribute\'s settings.\n\nFor example, use the option key "hybrid" not the label "Hybrid" — using the label will be silently ignored.\n\nFor `multiple_choice` type, pass an **array of option keys** (not display labels). For example, if options have keys `"sunroof"` and `"leather_seats"`, pass `["sunroof", "leather_seats"]`.\n',
              ),
              'identifiers?': type({
                'ext_id?': type('string').describe(
                  'ext_id is ID of record in the external system that client wants to store in the object system.',
                ),
                'id?': type('number.integer').describe(
                  'Internal ID of the object record generated by Brevo',
                ),
              }).describe(
                "Identifiers for the object record. Supports `id` (singular, not `ids`) or `ext_id`.\n- `ext_id`: Your external system's identifier for this record.\n- `id`: Internal Brevo record ID — can only be used for **updating** existing records, not for creation.\nNOTE:\n- This is an optional field. If no identifier is provided, Brevo auto-generates an internal ID that you can use for future operations.\n- If both `ext_id` and `id` are provided, `id` takes precedence and the operation is treated as an update. It is recommended to provide only one identifier per record.\n",
              ),
            }),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 1000'))
          .describe(
            'List of object records to be upsert. Each record can have attributes, identifiers, and associations.',
          ),
      }),
    )
    .output(
      type({
        'message?': 'string',
        'processId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Unique Id for the batch process used to track the status of the batch. **How to use this processId:**   Refer to the [Get process status API](https://developers.brevo.com/reference/get-process) to check the execution status of this batch using the returned `processId`.',
          ),
      }),
    ),
  getObjectsObjectTypeRecords: oc
    .route({
      method: 'GET',
      path: '/objects/{object_type}/records',
      tags: ['Custom Objects'],
      summary: 'Get the list of object records and total records count for an object.',
      description:
        '<Note title="Enterprise access only">Custom objects are only available to Enterprise plans.\nThis feature is in beta. These are subject to change.</Note>\nThis API retrieves a list of object records along with their associated records and provides the total count of records for the specified object. **Note**: Contact as object type is not supported in this endpoint.',
      successDescription:
        'A list of object records for an object type. If association param is set true it will return 5 associated records per association for an object type.',
    })
    .input(
      type({
        object_type: type('string'),
        limit: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        page_num: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'sort?': type("'asc' | 'desc'"),
        'association?': type("'true' | 'false'"),
      }),
    )
    .output(
      type({
        'count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Total number of object records for an object type.'),
        'records?': type(
          type({
            'associations?': type(
              type(
                type({
                  'object_type?': type('string').describe('Type of the associated object'),
                  'records?': type(
                    type(
                      type({
                        'identifiers?': type({
                          'id?': type('number.integer').describe(
                            'Internal ID of the object record generated by Brevo',
                          ),
                        }).describe('Identifiers attached with the associated object record.'),
                      }),
                    ).or(
                      type({
                        'identifiers?': type({
                          'id?': type('number.integer').describe(
                            'Internal ID of the object record generated by Brevo',
                          ),
                        }).describe('Identifiers attached with the associated object record.'),
                      }),
                    ),
                  ).array(),
                }),
              ).or(
                type({
                  'object_type?': type('string').describe('Type of the associated object'),
                  'records?': type(
                    type(
                      type({
                        'identifiers?': type({
                          'id?': type('number.integer').describe(
                            'Internal ID of the insurance object record generated by Brevo',
                          ),
                        }).describe(
                          'Identifiers attached with the associated object record. Only includes the internal ID.',
                        ),
                      }),
                    ).or(
                      type({
                        'identifiers?': type({
                          'id?': type('number.integer').describe(
                            'Internal ID of the insurance object record generated by Brevo',
                          ),
                        }).describe(
                          'Identifiers attached with the associated object record. Only includes the internal ID.',
                        ),
                      }),
                    ),
                  ).array(),
                }),
              ),
            )
              .array()
              .describe(
                'List of associations for the object record. If association query param is true it will return 5 associated records per association.',
              ),
            'attributes?': type({}).describe(
              'Key-value pairs of attribute data for the object record. Each key is the attribute **key** (e.g., `company_name`, `engine_type`), not the attribute label (e.g., "Company Name", "Engine Type"). Only attributes that already exist in the object schema will be present.\nFor `category` or `multiple_category` attributes, the value is the option **key** (not the option label or option ID).\n',
            ),
            'createdAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp when the object record was created'),
            'identifiers?': type({
              'ext_id?': type('string').describe('External ID of the record in your system.'),
              'id?': type('number.integer').describe(
                'Internal ID of the object record generated by Brevo.',
              ),
            }).describe(
              "Identifiers for the object record. Supports `id` (singular, not `ids`) or `ext_id`.\n- `ext_id`: Your external system's identifier for this record.\n- `id`: Internal Brevo record ID.\n",
            ),
            'updatedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp when the object record was last updated'),
          }),
        ).array(),
      }),
    ),
  postObjectsObjectTypeBatchDelete: oc
    .route({
      method: 'POST',
      path: '/objects/{object_type}/batch/delete',
      tags: ['Custom Objects'],
      summary: 'Delete multiple object records (up to 1000) asynchronously',
      description:
        'Use this endpoint to delete multiple object records of the same object-type in one request.\nThe request is accepted and processed asynchronously. You can track the status of the deletion process using the returned **processId**.\n**Limitations:** - Each request can contain up to **1000** object record identifiers - Either `ids` or `ext_ids` must be provided, but **not both** in the same request - Deletion of Brevo standard object records is not supported via this endpoint - If more records must be deleted, send multiple batch requests\n',
      successStatus: 202,
      successDescription: 'Batch request accepted for deletion - process started',
    })
    .input(
      type({
        object_type: type('string'),
        'identifiers?': type(
          type({
            ids: type('number.integer[]')
              .and(type('unknown[] <= 1000'))
              .describe('List of object record IDs'),
          }),
        )
          .or(
            type({
              ext_ids: type('string[]')
                .and(type('unknown[] <= 1000'))
                .describe('List of external record identifiers'),
            }),
          )
          .describe(
            'Either `ids` or `ext_ids` must be provided, but not both in the same request.',
          ),
      }),
    )
    .output(
      type({
        'processId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Identifier for batch process tracking'),
        'message?': 'string',
      }),
    ),
  getObjectsObjectTypeAssociatedRecords: oc
    .route({
      method: 'GET',
      path: '/objects/{object_type}/associated-records',
      tags: ['Custom Objects'],
      summary: 'Get the records associated with an object record',
      description:
        '<Note title="Enterprise access only">Custom objects are only available to Enterprise plans.\nThis feature is in beta. These are subject to change.</Note>\nReturns the records associated with a single source record. Associations of every type are returned together in one paginated list, ordered by association creation time with the most recently created association first.\n\n**Identifying the source record**\nProvide exactly one of `id`, `ext_id`, `email` or `sms`. Passing none of them, or more than one, returns `400`. `email` and `sms` are only accepted when `object_type` is `contact`; using either with any other object type returns `400`.\n\n**Object types**\nUse the object type exactly as it is defined in your account, for example `vehicle` for a custom object of that name, or `contact` for contacts. An object type that does not exist in your account returns `400`.\n\n**Filtering by associated object type**\nUse `type` to restrict the response to one or more associated object types, for example `?type=contact&type=garage`. Up to 5 types can be requested per call; more returns `400`. When `type` is omitted, associations of every type are returned.\n\n**Pagination**\nResults are returned 20 per page. The page size is fixed and cannot be changed. Increase `offset` by 20 to walk through the pages until `has_more` is `false`. An `offset` beyond the last record returns an empty `items` array with `has_more` set to `false`.\n\n**Working with contacts**\n- `contact` is supported both as the source `object_type` and as an associated object type.\n- An `id`, `ext_id`, `email` or `sms` that matches no contact returns `404`.\n- If several contacts share the same `ext_id`, `email` or `sms`, identify the contact by `id` to be sure of which one is used.\n- Contacts returned in `items` carry all of the contact\'s attributes, with attribute keys in lowercase — `email`, `first_name`, `last_name`, `sms`, `ext_id`, and any other contact attribute lowercased.\n- For contacts, `ext_id`, `created_at` and `updated_at` are not returned on `object`. A contact\'s external ID is available as `attributes.ext_id` when it is set.',
      successDescription: 'A page of records associated with the source record.',
    })
    .input(
      type({
        object_type: type('string'),
        'id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'ext_id?': type('string'),
        'email?': type('string'),
        'sms?': type('string'),
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 5')),
        ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(
      type({
        'has_more?': type('boolean').describe(
          '`true` when at least one more associated record exists after this page.',
        ),
        'items?': type(
          type({
            'object?': type({
              'attributes?': type({}).describe(
                'Key-value pairs of attribute data for the associated record. Each key is the attribute **key** (e.g., `company_name`, `engine_type`), not the attribute label (e.g., "Company Name", "Engine Type").\nFor `category` or `multiple_category` attributes, the value is the option **key** (not the option label or option ID).\nFor contacts, attribute keys are returned in lowercase, for example `email`, `first_name`, `last_name`, `sms` and `ext_id`.\n',
              ),
              'created_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Timestamp when the associated record was created. Not returned for contacts.',
              ),
              'ext_id?': type('string').describe(
                'External ID of the associated record in your system. Not returned for contacts, whose external ID is available as `attributes.ext_id`.',
              ),
              'id?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Internal ID of the associated record generated by Brevo.'),
              'updated_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Timestamp when the associated record was last updated. Not returned for contacts.',
              ),
            }).describe(
              'The associated record. `ext_id`, `attributes`, `created_at` and `updated_at` are omitted when they are not available for the record.',
            ),
            'type?': type('string').describe('Object type of the associated record.'),
          }),
        )
          .array()
          .describe(
            'Associated records for this page, up to 20 per page. Fewer when the last page is reached, empty when the source record has no matching associations.',
          ),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The offset that was requested.'),
      }),
    ),
  getContacts: oc
    .route({
      method: 'GET',
      path: '/contacts',
      tags: ['Contacts'],
      summary: 'Get all the contacts',
      description:
        'Retrieve all contacts from your Brevo account with support for pagination, filtering, and sorting. Results default to 50 contacts per page (maximum 1000) sorted in descending order of creation, and can be filtered by modification date, creation date, contact IDs (up to 20), list IDs, segment ID, or contact attributes using the equals operator. Note that either listIds or segmentId can be passed but not both simultaneously.',
      successDescription: 'All contacts listed',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'modifiedSince?': type('string'),
        'createdSince?': type('string'),
        'sort?': type("'asc' | 'desc'"),
        'ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            ).array(),
          ).and(type('unknown[] <= 20')),
        ),
        'segmentId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'listIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ),
        'filter?': type('string'),
      }),
    )
    .output(GetContactsSchema),
  postContacts: oc
    .route({
      method: 'POST',
      path: '/contacts',
      tags: ['Contacts'],
      summary: 'Create a contact',
      description:
        '<Note>Follow this format when passing a "SMS" phone number as an attribute.\nAccepted Number Formats 91xxxxxxxxxx +91xxxxxxxxxx 0091xxxxxxxxxx</Note>\nCreates new contacts on Brevo. Contacts can be created by passing either - <br><br> 1. email address of the contact (email_id),  <br> 2. phone number of the contact (to be passed as "SMS" field in "attributes" along with proper country code), For example- {"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"} <br> 3. ext_id <br>',
      successStatus: 201,
      successDescription: 'Contact created',
    })
    .input(
      type({
        'attributes?': type({ '[string]': 'number | string | boolean | string[]' }).describe(
          'Pass the set of attributes and their values. The attribute\'s parameter should be passed in capital letter while creating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored. **These attributes must be present in your Brevo account**. For eg: **{"FNAME":"Elly", "LNAME":"Roger", "COUNTRIES": ["India","China"]}**\n',
        ),
        'email?': type('string.email').describe(
          'Email address of the user. **Mandatory if "ext_id"  & "SMS" field is not passed.**\n',
        ),
        'emailBlacklisted?': type('boolean').describe(
          'Set this field to blacklist the contact for emails (emailBlacklisted = true)',
        ),
        'ext_id?': type('string').describe('Pass your own Id to create a contact.'),
        'listIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Id of the list to add the contact to'),
        )
          .array()
          .describe('Ids of the lists to add the contact to'),
        'smsBlacklisted?': type('boolean').describe(
          'Set this field to blacklist the contact for SMS (smsBlacklisted = true)',
        ),
        'smtpBlacklistSender?': type('string.email[]').describe(
          'transactional email forbidden sender for contact. Use only for email Contact ( only available if updateEnabled = true )',
        ),
        'updateEnabled?': type('boolean').describe(
          'Facilitate to update the existing contact in the same request (updateEnabled = true)',
        ),
        'forceMerge?': type('boolean').describe(
          'When true, if the contact being created shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
        ),
        'getId?': type('boolean').describe(
          'When true, the response returns the `id` of the surviving contact after merge.',
        ),
      }),
    )
    .output(
      type({
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the contact when a new contact is created'),
      }),
    ),
  getContactsAttributes: oc
    .route({
      method: 'GET',
      path: '/contacts/attributes',
      tags: ['Contacts'],
      summary: 'List all attributes',
      description:
        'Retrieve all contact attributes defined in your Brevo account, grouped by category (normal, transactional, category, calculated, global). Each attribute includes its name, type, and category, along with enumeration values for category-type attributes and options for multiple-choice-type attributes.',
      successDescription: 'Attributes listed',
    })
    .output(
      type({
        attributes: type(
          type({
            'calculatedValue?': type('string').describe('Calculated value formula'),
            category: type(
              "'normal' | 'transactional' | 'category' | 'calculated' | 'global'",
            ).describe('Category of the attribute'),
            'enumeration?': type(
              type({
                label: type('string').describe('Label of the "category" type attribute'),
                value: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe(
                    'Numeric ID of the "category" type attribute value. Set to 0 when the raw value cannot be converted to an integer (for example non-numeric values such as "en" or "fr"). Refer to `valueStr` for the original string representation.',
                  ),
                valueStr: type('string').describe(
                  'String representation of the "category" type attribute value. Always contains the original value as stored. Use this field when the attribute value is non-numeric (e.g. "en", "fr") or when you need the exact string form alongside the numeric `value`.',
                ),
              }),
            )
              .array()
              .describe('Parameter only available for "category" type attributes.'),
            'multiCategoryOptions?': type(
              type('string').describe('Options of the "multiple-choice" type attribute'),
            )
              .array()
              .describe('Parameter only available for "multiple-choice" type attributes.'),
            name: type('string').describe('Name of the attribute'),
            'type?': type(
              "'text' | 'date' | 'float' | 'id' | 'boolean' | 'multiple-choice' | 'user'",
            ).describe('Type of the attribute'),
          }),
        )
          .array()
          .describe('Listing of available contact attributes in your account'),
      }),
    ),
  postContactsAttributesAttributeCategoryAttributeName: oc
    .route({
      method: 'POST',
      path: '/contacts/attributes/{attributeCategory}/{attributeName}',
      tags: ['Contacts'],
      summary: 'Create contact attribute',
      description:
        'Create a new contact attribute under the specified category and name. The required body properties depend on the category: use "type" for normal, transactional, or category attributes; use "value" for calculated or global attributes; use "enumeration" for category attributes; and use "multiCategoryOptions" for normal multiple-choice attributes. None of the category or multicategory option values can exceed 200 characters.',
      successStatus: 201,
      successDescription: 'Attribute created',
    })
    .input(
      type({
        attributeCategory: type(
          "'normal' | 'transactional' | 'category' | 'calculated' | 'global'",
        ),
        attributeName: type('string'),
        'enumeration?': type(
          type({
            label: type('string').describe('Label of the value'),
            value: type('number.integer').describe('Id of the value'),
          }),
        )
          .array()
          .describe(
            'List of values and labels that the attribute can take. **Use only if the attribute\'s category is "category"**. None of the category options can exceed max 200 characters. For example: **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
          ),
        'isRecurring?': type('boolean').describe(
          "Type of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
        ),
        'multiCategoryOptions?': type('string[]').describe(
          'List of options you want to add for multiple-choice attribute. **Use only if the attribute\'s category is "normal" and attribute\'s type is "multiple-choice". None of the multicategory options can exceed max 200 characters.** For example: **["USA","INDIA"]**\n',
        ),
        'type?': type(
          "'text' | 'date' | 'float' | 'boolean' | 'id' | 'category' | 'multiple-choice' | 'user'",
        ).describe(
          "Type of the attribute. **Use only if the attribute's category is 'normal', 'category' or 'transactional'** Type **user and multiple-choice** is only available if the category is **normal** attribute Type **id** is only available if the category is **transactional** attribute Type **category** is only available if the category is **category** attribute\n",
        ),
        'value?': type('string').describe(
          "Value of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
        ),
      }),
    ),
  putContactsAttributesAttributeCategoryAttributeName: oc
    .route({
      method: 'PUT',
      path: '/contacts/attributes/{attributeCategory}/{attributeName}',
      tags: ['Contacts'],
      summary: 'Update contact attribute',
      description:
        'Update an existing contact attribute identified by its category and name. For category-type attributes, you can update the enumeration values; for calculated or global attributes, update the computed value formula; and for normal multiple-choice attributes, update the multicategory options. None of the category or multicategory option values can exceed 200 characters.',
      successStatus: 204,
      successDescription: 'Attribute updated',
    })
    .input(
      type({
        attributeCategory: type("'category' | 'calculated' | 'global' | 'normal'"),
        attributeName: type('string'),
        'enumeration?': type(
          type({
            label: type('string').describe('Label of the value'),
            value: type('number.integer').describe('Id of the value'),
          }),
        )
          .array()
          .describe(
            'List of the values and labels that the attribute can take. **Use only if the attribute\'s category is "category"** None of the category options can exceed max 200 characters. For example, **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
          ),
        'multiCategoryOptions?': type('string[]').describe(
          'Use this option to add multiple-choice attributes options only if the attribute\'s category is "normal". **This option is specifically designed for updating multiple-choice attributes. None of the multicategory options can exceed max 200 characters.**. For example: **["USA","INDIA"]**\n',
        ),
        'value?': type('string').describe(
          "Value of the attribute to update. **Use only if the attribute's category is 'calculated' or 'global'**\n",
        ),
      }),
    ),
  deleteContactsAttributesAttributeCategoryAttributeName: oc
    .route({
      method: 'DELETE',
      path: '/contacts/attributes/{attributeCategory}/{attributeName}',
      tags: ['Contacts'],
      summary: 'Delete an attribute',
      description:
        'Permanently delete an existing contact attribute by its category and name. The attribute must exist in the specified category (normal, transactional, category, calculated, or global), otherwise a 404 error is returned.',
      successStatus: 204,
      successDescription: 'Attribute deleted',
    })
    .input(
      type({
        attributeCategory: type(
          "'normal' | 'transactional' | 'category' | 'calculated' | 'global'",
        ),
        attributeName: type('string'),
      }),
    ),
  deleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOption: oc
    .route({
      method: 'DELETE',
      path: '/contacts/attributes/{attributeType}/{multipleChoiceAttribute}/{multipleChoiceAttributeOption}',
      tags: ['Contacts'],
      summary: 'Delete a multiple-choice attribute option',
      description:
        'Delete a specific option from an existing multiple-choice contact attribute. The attribute type must be "multiple-choice", and both the attribute name and the option to delete must already exist in your account.',
      successStatus: 204,
      successDescription: 'Multiple-Choice Attribute Option Deleted Successfully.',
    })
    .input(
      type({
        attributeType: type("'multiple-choice'"),
        multipleChoiceAttribute: type('string'),
        multipleChoiceAttributeOption: type('string'),
      }),
    ),
  postContactsBatch: oc
    .route({
      method: 'POST',
      path: '/contacts/batch',
      tags: ['Contacts'],
      summary: 'Update multiple contacts',
      description:
        'Update multiple contacts in a single API call by passing an array of contact objects. Each contact in the array must be identified by one of: email, id, or sms (only one identifier per contact). You can update attributes, blacklist status, list memberships, ext_id, and transactional email forbidden senders for each contact in the batch.',
      successStatus: 204,
      successDescription: 'All contacts updated',
    })
    .input(
      type({
        'contacts?': type(
          type({
            'attributes?': type({ '[string]': 'unknown' }).describe(
              'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attribtes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger"}**. Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
            ),
            'email?': type('string.email').describe(
              'Email address of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
            ),
            'emailBlacklisted?': type('boolean').describe(
              'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
            ),
            'ext_id?': type('string').describe('Pass your own Id to update ext_id of a contact.'),
            'id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'id of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
              ),
            'listIds?': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Id of the list to add the contact to'),
            )
              .array()
              .describe('Ids of the lists to add the contact to'),
            'sms?': type('string').describe(
              'SMS of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
            ),
            'smsBlacklisted?': type('boolean').describe(
              'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
            ),
            'smtpBlacklistSender?': type('string.email[]').describe(
              'transactional email forbidden sender for contact. Use only for email Contact',
            ),
            'unlinkListIds?': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Id of the list to remove the contact from'),
            )
              .array()
              .describe('Ids of the lists to remove the contact from'),
          }),
        )
          .array()
          .describe('List of contacts to be updated'),
      }),
    ),
  postContactsDoubleOptinConfirmation: oc
    .route({
      method: 'POST',
      path: '/contacts/doubleOptinConfirmation',
      tags: ['Contacts'],
      summary: 'Create Contact via DOI (Double-Opt-In) Flow',
      description:
        '<Note title="How to use attributes param?">attributes param in this endpoint is an object containing key-value pairs where values can be either a string, integer, array, or boolean. You can create key-value pairs with these four datatypes. When a value is an array, it should be an array of strings.</Note>',
      successStatus: 201,
      successDescription: 'DOI Contact created',
    })
    .input(
      type({
        'attributes?': type({ '[string]': 'number | string | boolean | string[]' }).describe(
          "Pass the set of attributes and their values. **These attributes must be present in your Brevo account**. For eg. **{'FNAME':'Elly', 'LNAME':'Roger', 'COUNTRIES': ['India','China']}**\n",
        ),
        'contactPixelTrackingConsent?': type('boolean').describe(
          'Consent of the DOI recipient for open (pixel) and click tracking in the double opt-in confirmation email, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
        ),
        email: type('string.email').describe(
          'Email address where the confirmation email will be sent. This email address will be the identifier for all other contact attributes.',
        ),
        'excludeListIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Id of the list'),
        )
          .array()
          .describe('Lists under user account where contact should not be added'),
        includeListIds: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Id of the list'),
        )
          .array()
          .describe('Lists under user account where contact should be added'),
        redirectionUrl: type('string.url').describe(
          'URL of the web page that user will be redirected to after clicking on the double opt in URL. When editing your DOI template you can reference this URL by using the tag **{{ params.DOIurl }}**.\n',
        ),
        templateId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the Double opt-in (DOI) template'),
      }),
    ),
  postContactsExport: oc
    .route({
      method: 'POST',
      path: '/contacts/export',
      tags: ['Contacts'],
      summary: 'Export contacts',
      description:
        'It returns the background process ID which on completion calls the notify URL that you have set in the input. File will be available in csv.\n\nWhen no contact matches the filter, no export process is created: the endpoint answers `200` with an empty object instead of `202` with a processId. A recurring export should treat that as "nothing to do" rather than as a failure, and must not assume a processId is always present.',
      successStatus: 202,
      successDescription: 'process id created',
    })
    .input(
      type({
        customContactFilter: type({
          'actionForContacts?': type(
            "'allContacts' | 'subscribed' | 'unsubscribed' | 'unsubscribedPerList'",
          ).describe(
            '**Mandatory if neither actionForEmailCampaigns nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of the provided action, restricted to the contacts selected by the other filters below. * **allContacts** - Fetch all the selected contacts. * **subscribed & unsubscribed** - Fetch the subscribed / unsubscribed (blacklisted via any means) contacts among the selected contacts. * **unsubscribedPerList** - Fetch the contacts that are unsubscribed from the given listId only; this action requires listId.\n\nThe selection must be narrowed by at least one of **listId**, **segmentId**, **modifiedSince** or **createdSince**. Any of them can be combined with the action, so for example `unsubscribed` together with `modifiedSince` exports the contacts that are currently blocklisted and were modified after the given date-time, with no list or segment involved.\n',
          ),
          'actionForEmailCampaigns?': type(
            "'openers' | 'nonOpeners' | 'clickers' | 'nonClickers' | 'unsubscribed' | 'hardBounces' | 'softBounces'",
          ).describe(
            '**Mandatory if neither actionForContacts nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of provided action applied on email campaigns. * **openers & nonOpeners** - emailCampaignId is mandatory. Fetch the list of readers / non-readers for a particular email campaign. * **clickers & nonClickers** - emailCampaignId is mandatory. Fetch the list of clickers / non-clickers for a particular email campaign. * **unsubscribed** - emailCampaignId is mandatory. Fetch the list of all unsubscribed (blacklisted via any means) contacts for a particular email campaign. * **hardBounces & softBounces** - emailCampaignId is optional. Fetch the list of hard bounces / soft bounces for a particular / all email campaign(s).\n',
          ),
          'actionForSmsCampaigns?': type("'hardBounces' | 'softBounces' | 'unsubscribed'").describe(
            '**Mandatory if neither actionForContacts nor actionForEmailCampaigns is passed.** This will export the contacts on the basis of provided action applied on sms campaigns. * **unsubscribed** - Fetch the list of all unsubscribed (blacklisted via any means) contacts for all / particular sms campaigns. * **hardBounces & softBounces** - Fetch the list of hard bounces / soft bounces for all / particular sms campaigns.\n',
          ),
          'createdSince?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts created after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset.\n',
          ),
          'emailCampaignId?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Considered only if **actionForEmailCampaigns** is passed, ignored otherwise. **Mandatory if action is one of the following - openers, nonOpeners, clickers, nonClickers, unsubscribed.** The id of the email campaign for which the corresponding action shall be applied in the filter.\n',
            ),
          'listId?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'ID of the list. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
            ),
          'modifiedSince?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            "Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts modified after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset. Note that a contact's modification date changes on any update, not only on a subscription change.\n",
          ),
          'segmentId?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'ID of the segment. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
            ),
          'smsCampaignId?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Considered only if **actionForSmsCampaigns** is passed, ignored otherwise. The id of sms campaign for which the corresponding action shall be applied in the filter.\n',
            ),
        }).describe('Set the filter for the contacts to be exported.\n'),
        'disableNotification?': type('boolean').describe(
          'To avoid generating the email notification upon contact export, pass **true**',
        ),
        'exportAttributes?': type('string[]').describe(
          "List of all the attributes that you want to export. **These attributes must be present in your contact database. It is required if exportMandatoryAttributes is set false. ** For example: **['fname', 'lname', 'email']**\n",
        ),
        'exportMandatoryAttributes?': type('boolean').describe(
          'To export mandatory attributes like EMAIL, ADDED_TIME, MODIFIED_TIME',
        ),
        'exportMetadata?': type('string[]').describe(
          'Export metadata of contacts such as _listIds, ADDED_TIME, MODIFIED_TIME.',
        ),
        'exportDateInUTC?': type('boolean').describe(
          'Specifies whether the date fields createdAt, modifiedAt in the exported data should be returned in UTC format.',
        ),
        'exportSubscriptionStatus?': type('string[]').describe(
          'Export subscription status of contacts for email & sms marketting. Pass email_marketing to obtain the marketing email subscription status & sms_marketing to retrieve the marketing SMS status of the contact.',
        ),
        'notifyUrl?': type('string.url').describe(
          'Webhook that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
        ),
      }),
    )
    .output(
      type({
        processId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the process created'),
      }),
    ),
  getContactsFolders: oc
    .route({
      method: 'GET',
      path: '/contacts/folders',
      tags: ['Contacts'],
      summary: 'Get all folders',
      description:
        "<Note>Ongoing changes for this endpoint\nWe're dropping support for the response attributes totalSubscribers and totalBlacklisted.\nThese are non breaking changes.\nThe default value for the attributes will be 0.\nThe uniqueSubscribers field is deprecated</Note>",
      successDescription: 'Folders informations',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(
      type({
        'count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of folders available in your account'),
        'folders?': type(GetFolderSchema).array(),
      }),
    ),
  postContactsFolders: oc
    .route({
      method: 'POST',
      path: '/contacts/folders',
      tags: ['Contacts'],
      summary: 'Create a folder',
      description:
        'Create a new folder to organize your contact lists. Folders serve as containers for grouping related lists together. The folder name is required and must be provided in the request body.',
      successStatus: 201,
      successDescription: 'successfully created',
    })
    .input(CreateUpdateFolderSchema)
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the object created'),
      }),
    ),
  getContactsFoldersFolderId: oc
    .route({
      method: 'GET',
      path: '/contacts/folders/{folderId}',
      tags: ['Contacts'],
      summary: "Returns a folder's details",
      description:
        "<Note>Ongoing changes for this endpoint.\nWe're dropping support for the response attributes totalSubscribers and totalBlacklisted.\nThese are non breaking changes. The default value for the attributes will be 0.</Note>",
      successDescription: 'Folder details',
    })
    .input(
      type({
        folderId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GetFolderSchema),
  putContactsFoldersFolderId: oc
    .route({
      method: 'PUT',
      path: '/contacts/folders/{folderId}',
      tags: ['Contacts'],
      summary: 'Update a folder',
      description:
        'Update the name of an existing folder identified by its ID. The new folder name must be provided in the request body. Returns a 404 error if the folder ID does not exist.',
      successStatus: 204,
      successDescription: 'Folder updated',
    })
    .input(
      type({
        folderId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string').describe('Name of the folder'),
      }),
    ),
  deleteContactsFoldersFolderId: oc
    .route({
      method: 'DELETE',
      path: '/contacts/folders/{folderId}',
      tags: ['Contacts'],
      summary: 'Delete a folder (and all its lists)',
      description:
        'Permanently delete a folder identified by its ID. Deleting a folder will also delete all the contact lists contained within it. This action cannot be undone.',
      successStatus: 204,
      successDescription: 'Folder deleted',
    })
    .input(
      type({
        folderId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getContactsFoldersFolderIdLists: oc
    .route({
      method: 'GET',
      path: '/contacts/folders/{folderId}/lists',
      tags: ['Contacts'],
      summary: 'Get lists in a folder',
      description:
        "<Note>Ongoing changes for this endpoint.\nWe're dropping support for the response attributes totalSubscribers and totalBlacklisted.\nThese are non breaking changes. The default value for the attributes will be 0.</Note>",
      successDescription: "Folder's Lists details",
    })
    .input(
      type({
        folderId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(
      type({
        'count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of lists in the folder'),
        'lists?': type(GetListSchema).array(),
      }),
    ),
  postContactsImport: oc
    .route({
      method: 'POST',
      path: '/contacts/import',
      tags: ['Contacts'],
      summary: 'Import contacts',
      description:
        "It returns the background process ID which on completion calls the notify URL that you have set in the input. **Note**: - Any contact attribute that doesn't exist in your account will be ignored at import end.\n",
      successStatus: 202,
      successDescription: 'process id created',
    })
    .input(
      type({
        'disableNotification?': type('boolean').describe('To disable email notification'),
        'emailBlacklist?': type('boolean').describe('To blacklist all the contacts for email'),
        'emptyContactsAttributes?': type('boolean').describe(
          'To facilitate the choice to erase any attribute of the existing contacts with empty value. emptyContactsAttributes = true means the empty fields in your import will erase any attribute that currently contain data in Brevo, & emptyContactsAttributes = false means the empty fields will not affect your existing data ( **only available if `updateExistingContacts` set to true **)\n',
        ),
        'fileBody?': type('string').describe(
          '**Mandatory if fileUrl and jsonBody is not defined.** CSV content to be imported. Use semicolon to separate multiple attributes. **Maximum allowed file body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of file body size while parsing. Please use fileUrl instead to import bigger files.\n',
        ),
        'fileUrl?': type('string.url').describe(
          '**Mandatory if fileBody and jsonBody is not defined.** URL of the file to be imported (**no local file**). Possible file formats: #### .txt, .csv, .json\n',
        ),
        'jsonBody?': type(
          type({
            'attributes?': type('unknown').describe('List of attributes to be imported'),
            'email?': 'string',
          }),
        )
          .array()
          .describe(
            '**Mandatory if fileUrl and fileBody is not defined.** JSON content to be imported. **Maximum allowed json body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of json body size while parsing. Please use fileUrl instead to import bigger files.\n',
          ),
        'listIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List Id in which the contacts shall be imported'),
        )
          .array()
          .describe(
            '**Mandatory if newList is not defined.** Ids of the lists in which the contacts shall be imported. For example, **[2, 4, 7]**.\n',
          ),
        'consentGroupIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Consent group Id'),
        )
          .array()
          .describe(
            '**Optional.** Ids of the consent groups to which all imported contacts will be added. Requires consent groups to be enabled for the organisation. For example, **[1, 3]**.\n',
          ),
        'newList?': type({
          'folderId?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Id of the folder where this new list shall be created. **Mandatory if listName is not empty**\n',
            ),
          'listName?': type('string').describe(
            'List with listName will be created first and users will be imported in it. **Mandatory if listIds is empty**.\n',
          ),
        }).describe(
          'To create a new list and import the contacts into it, pass the listName and an optional folderId.',
        ),
        'notifyUrl?': type('string.url').describe(
          'URL that will be called once the import process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
        ),
        'smsBlacklist?': type('boolean').describe('To blacklist all the contacts for sms'),
        'updateExistingContacts?': type('boolean').describe(
          'To facilitate the choice to update the existing contacts',
        ),
      }),
    )
    .output(
      type({
        processId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the process created'),
      }),
    ),
  getContactsLists: oc
    .route({
      method: 'GET',
      path: '/contacts/lists',
      tags: ['Contacts'],
      summary: 'Get all the lists',
      description:
        "<Note>Ongoing changes for this endpoint.\nWe're dropping support for the response attributes totalSubscribers and totalBlacklisted.\nThese are non breaking changes. The default value for the attributes will be 0.</Note>",
      successDescription: 'Lists informations',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(
      type({
        'count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of lists in your account'),
        'lists?': type(
          type(GetListSchema).and(
            type({
              folderId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the folder'),
            }),
          ),
        )
          .array()
          .describe('Listing of all the lists available in your account'),
      }),
    ),
  postContactsLists: oc
    .route({
      method: 'POST',
      path: '/contacts/lists',
      tags: ['Contacts'],
      summary: 'Create a list',
      description:
        'Create a new contact list inside a specified folder. Both the list name and the parent folder ID are required. The newly created list will be empty and ready to receive contacts via the add contacts endpoint.',
      successStatus: 201,
      successDescription: 'successfully created',
    })
    .input(
      type({
        folderId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the parent folder in which this list is to be created'),
        name: type('string').describe('Name of the list'),
      }),
    )
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the object created'),
      }),
    ),
  getContactsListsListId: oc
    .route({
      method: 'GET',
      path: '/contacts/lists/{listId}',
      tags: ['Contacts'],
      summary: "Get a list's details",
      description:
        'Retrieve the details of a specific contact list by its ID, including its name, folder ID, creation date, subscriber counts, and campaign statistics. You can optionally filter campaign statistics by providing startDate and endDate parameters (both must be used together in YYYY-MM-DD format).',
      successDescription: 'List informations',
    })
    .input(
      type({
        listId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startDate?': type('string'),
        'endDate?': type('string'),
      }),
    )
    .output(
      type(GetListSchema).and(
        type({
          'campaignStats?': type(
            type({
              campaignId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the campaign'),
              stats: GetCampaignStatsSchema,
            }),
          ).array(),
          createdAt: type('string').describe(
            'Creation UTC date-time of the list (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          ),
          'dynamicList?': type('boolean').describe(
            'Status telling if the list is dynamic or not (true=dynamic, false=not dynamic)',
          ),
          folderId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the folder'),
        }),
      ),
    ),
  putContactsListsListId: oc
    .route({
      method: 'PUT',
      path: '/contacts/lists/{listId}',
      tags: ['Contacts'],
      summary: 'Update a list',
      description:
        'Update an existing contact list identified by its ID. You can update the list name, move it to a different folder by providing a new folderId, or both. Only one of the two parameters (name, folderId) needs to be provided per request.',
      successStatus: 204,
      successDescription: 'List updated',
    })
    .input(
      type({
        listId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'folderId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Id of the folder in which the list is to be moved. Either of the two parameters (name, folderId) can be updated at a time.',
          ),
        'name?': type('string').describe(
          'Name of the list. Either of the two parameters (name, folderId) can be updated at a time.',
        ),
      }),
    ),
  deleteContactsListsListId: oc
    .route({
      method: 'DELETE',
      path: '/contacts/lists/{listId}',
      tags: ['Contacts'],
      summary: 'Delete a list',
      description:
        'Permanently delete a contact list identified by its ID. The contacts in the list are not deleted; they are only removed from this list. Returns a 404 error if the list ID does not exist.',
      successStatus: 204,
      successDescription: 'List deleted',
    })
    .input(
      type({
        listId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getContactsListsListIdContacts: oc
    .route({
      method: 'GET',
      path: '/contacts/lists/{listId}/contacts',
      tags: ['Contacts'],
      summary: 'Get contacts in a list',
      description:
        'Retrieve all contacts belonging to a specific list, identified by its list ID. Results are paginated with a default of 50 contacts per page (maximum 500) and sorted in descending order of creation. You can optionally filter contacts by their modification date using the modifiedSince parameter.',
      successDescription: 'Contact informations',
    })
    .input(
      type({
        listId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'modifiedSince?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(GetContactsSchema),
  postContactsListsListIdContactsAdd: oc
    .route({
      method: 'POST',
      path: '/contacts/lists/{listId}/contacts/add',
      tags: ['Contacts'],
      summary: 'Add existing contacts to a list',
      successStatus: 201,
      successDescription:
        'All contacts have been added successfully to the list with details of failed ones',
    })
    .input(
      type({
        listId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PostContactInfoSchema),
  postContactsListsListIdContactsRemove: oc
    .route({
      method: 'POST',
      path: '/contacts/lists/{listId}/contacts/remove',
      tags: ['Contacts'],
      summary: 'Delete a contact from a list',
      successStatus: 201,
      successDescription:
        'All contacts have been removed successfully from the list with details of failed ones',
    })
    .input(
      type({
        listId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PostContactInfoSchema),
  getContactsSegments: oc
    .route({
      method: 'GET',
      path: '/contacts/segments',
      tags: ['Contacts'],
      summary: 'Get all the segments',
      description:
        'Retrieve all contact segments defined in your Brevo account with support for pagination and sorting. Results default to 10 segments per page (maximum 50) sorted in descending order of creation. Each segment includes its ID, name, category name, and last update timestamp.',
      successDescription: 'Segments informations',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(
      type({
        'count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of Segments in your account'),
        'segments?': type(
          type({
            categoryName: type('string').describe('Name of the Segment Category'),
            id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the segment'),
            segmentName: type('string').describe('Name of the Segment'),
            'updatedAt?': type('string').describe(
              'Last update UTC date-time of the segment (YYYY-MM-DDTHH:mm:ss.SSSZ)',
            ),
          }),
        )
          .array()
          .describe('Listing of all the segments available in your account'),
      }),
    ),
  getContactsConsentGroups: oc
    .route({
      method: 'GET',
      path: '/contacts/consent-groups',
      tags: ['ConsentGroups'],
      summary: 'List all consent groups',
      description:
        'Returns a paginated list of consent groups for the account.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account. Returns `403` if the feature is not activated.</Note>',
      successDescription: 'Paginated list of consent groups',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string'),
        'signupMode?': type("'manual' | 'automatic'"),
      }),
    )
    .output(ConsentGroupsListResponseSchema),
  postContactsConsentGroups: oc
    .route({
      method: 'POST',
      path: '/contacts/consent-groups',
      tags: ['ConsentGroups'],
      summary: 'Create a consent group',
      description:
        'Creates a new consent group for the account.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>',
      successStatus: 201,
      successDescription: 'Consent group created successfully',
    })
    .input(CreateConsentGroupRequestSchema)
    .output(ConsentGroupSchema),
  getContactsConsentGroupsId: oc
    .route({
      method: 'GET',
      path: '/contacts/consent-groups/{id}',
      tags: ['ConsentGroups'],
      summary: 'Get a consent group',
      description:
        'Returns a single consent group by ID for the account.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>',
      successDescription: 'Consent group details',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ConsentGroupSchema),
  putContactsConsentGroupsId: oc
    .route({
      method: 'PUT',
      path: '/contacts/consent-groups/{id}',
      tags: ['ConsentGroups'],
      summary: 'Update a consent group',
      description:
        'Updates name, description, or signupMode of a consent group. At least one field must be provided.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>',
      successDescription: 'Updated consent group',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string').describe('New name for the consent group (max 255 characters)'),
        'description?': type('string').describe('New description (max 500 characters)'),
        'signupMode?': type("'manual' | 'automatic'").describe('New signup mode'),
      }),
    )
    .output(ConsentGroupSchema),
  deleteContactsConsentGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/contacts/consent-groups/{id}',
      tags: ['ConsentGroups'],
      summary: 'Delete a consent group',
      description:
        'Deletes a consent group by ID and removes it from all associated contacts.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>',
      successStatus: 204,
      successDescription: 'Consent group deleted successfully',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getContactsIdentifier: oc
    .route({
      method: 'GET',
      path: '/contacts/{identifier}',
      tags: ['Contacts'],
      summary: "Get a contact's details",
      description:
        '<Note>Follow this format when passing a "SMS" phone number as an attribute.\nAccepted Number Formats 91xxxxxxxxxx +91xxxxxxxxxx 0091xxxxxxxxxx</Note>\nThere are 2 ways to get a contact <br><br> Option 1- https://api.brevo.com/v3/contacts/{identifier} <br><br> Option 2- https://api.brevo.com/v3/contacts/{identifier}?identifierType={} <br> <br> Option 1 only works if identifierType is email_id (for EMAIL), phone_id (for SMS) or contact_id (for ID of the contact),where you can directly pass the value of EMAIL, SMS and ID of the contact.   <br><br> Option 2 works for all identifierType, use email_id for EMAIL attribute, phone_id for SMS attribute, contact_id for ID of the contact, ext_id for EXT_ID attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute <br><br>Along with the contact details, this endpoint will show the statistics of contact for the recent 90 days by default. To fetch the earlier statistics, please use Get contact campaign stats ``https://developers.brevo.com/reference/contacts-7#getcontactstats`` endpoint with the appropriate date ranges.',
      successDescription: 'Contact informations',
    })
    .input(
      type({
        identifier: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'identifierType?': type(
          "'email_id' | 'phone_id' | 'contact_id' | 'ext_id' | 'whatsapp_id' | 'landline_number_id'",
        ),
        'startDate?': type('string'),
        'endDate?': type('string'),
      }),
    )
    .output(
      type(GetContactDetailsSchema).and(
        type({
          statistics: type({
            'clicked?': type(
              type({
                campaignId: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('ID of the campaign which generated the event'),
                links: type(
                  type({
                    count: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe('Number of clicks on this link for the campaign'),
                    eventTime: type('string').describe('UTC date-time of the event'),
                    ip: type('string').describe('IP from which the user has clicked on the link'),
                    url: type('string').describe('URL of the clicked link'),
                  }),
                )
                  .array()
                  .describe('Listing of the clicked links for the campaign'),
              }),
            )
              .array()
              .describe('Listing of the clicks generated by the contact'),
            'complaints?': type(
              type({
                campaignId: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('ID of the campaign which generated the event'),
                eventTime: type('string').describe('UTC date-time of the event'),
              }),
            )
              .array()
              .describe('Listing of the complaints generated by the contact'),
            'delivered?': type(
              type({
                campaignId: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('ID of the campaign which generated the event'),
                eventTime: type('string').describe('UTC date-time of the event'),
              }),
            )
              .array()
              .describe('Listing of the delivered campaign for the contact'),
            'hardBounces?': type(
              type({
                campaignId: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('ID of the campaign which generated the event'),
                eventTime: type('string').describe('UTC date-time of the event'),
              }),
            )
              .array()
              .describe('Listing of the hard bounces generated by the contact'),
            'messagesSent?': type(
              type({
                campaignId: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('ID of the campaign which generated the event'),
                eventTime: type('string').describe('UTC date-time of the event'),
              }),
            )
              .array()
              .describe('Listing of the sent campaign for the contact'),
            'opened?': type(
              type({
                campaignId: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('ID of the campaign which generated the event'),
                count: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('Number of openings for the campaign'),
                eventTime: type('string').describe('UTC date-time of the event'),
                ip: type('string').describe('IP from which the user has opened the email'),
              }),
            )
              .array()
              .describe('Listing of the openings generated by the contact'),
            'softBounces?': type(
              type({
                campaignId: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('ID of the campaign which generated the event'),
                eventTime: type('string').describe('UTC date-time of the event'),
              }),
            )
              .array()
              .describe('Listing of the soft bounces generated by the contact'),
            'transacAttributes?': type(type({}))
              .array()
              .describe('Listing of the transactional attributes for the contact'),
            'unsubscriptions?': type({
              adminUnsubscription: type(
                type({
                  eventTime: type('string').describe('UTC date-time of the event'),
                  'ip?': type('string').describe('IP from which the user has been unsubscribed'),
                }),
              )
                .array()
                .describe('Contact has been unsubscribed from the administrator'),
              userUnsubscription: type(
                type({
                  campaignId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('ID of the campaign which generated the event'),
                  eventTime: type('string').describe('UTC date-time of the event'),
                  'ip?': type('string').describe('IP from which the user has unsubscribed'),
                }),
              )
                .array()
                .describe('Contact unsubscribe via unsubscription link in a campaign'),
            }).describe('Listing of the unsubscription for the contact'),
          }).describe('Campaign statistics of the contact'),
        }),
      ),
    ),
  putContactsIdentifier: oc
    .route({
      method: 'PUT',
      path: '/contacts/{identifier}',
      tags: ['Contacts'],
      summary: 'Update a contact',
      description:
        '<Note>Follow this format when passing a "SMS" phone number as an attribute.\nAccepted Number Formats 91xxxxxxxxxx +91xxxxxxxxxx 0091xxxxxxxxxx</Note>\nThere are 2 ways to update a contact <br><br> Option 1- https://api.brevo.com/v3/contacts/{identifier} <br><br> Option 2- https://api.brevo.com/v3/contacts/{identifier}?identifierType={} <br> <br> Option 1 only works if identifierType is email_id (for EMAIL) or contact_id (for ID of the contact),where you can directly pass the value of EMAIL and ID of the contact.   <br><br> Option 2 works for all identifierType, use email_id for EMAIL attribute, contact_id for ID of the contact, ext_id for EXT_ID attribute, phone_id for SMS attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute',
      successStatus: 204,
      successDescription: 'Contact updated',
    })
    .input(
      type({
        identifier: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'identifierType?': type(
          "'email_id' | 'contact_id' | 'ext_id' | 'phone_id' | 'whatsapp_id' | 'landline_number_id'",
        ),
        'attributes?': type({ '[string]': 'number | string | boolean | string[]' }).describe(
          'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attributes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger", "COUNTRIES":["India","China"]}**. The attribute\'s parameter should be passed in capital letter while updating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored .Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
        ),
        'emailBlacklisted?': type('boolean').describe(
          'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
        ),
        'ext_id?': type('string').describe('Pass your own Id to update ext_id of a contact.'),
        'listIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Id of the list to add the contact to'),
        )
          .array()
          .describe('Ids of the lists to add the contact to'),
        'smsBlacklisted?': type('boolean').describe(
          'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
        ),
        'smtpBlacklistSender?': type('string.email[]').describe(
          'transactional email forbidden sender for contact. Use only for email Contact',
        ),
        'unlinkListIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Id of the list to remove the contact from'),
        )
          .array()
          .describe('Ids of the lists to remove the contact from'),
        'forceMerge?': type('boolean').describe(
          'When true, if the contact being updated shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
        ),
      }),
    ),
  deleteContactsIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/contacts/{identifier}',
      tags: ['Contacts'],
      summary: 'Delete a contact',
      description:
        'There are 2 ways to delete a contact <br><br> Option 1- https://api.brevo.com/v3/contacts/{identifier} <br><br> Option 2- https://api.brevo.com/v3/contacts/{identifier}?identifierType={} <br> <br> Option 1 only works if identifierType is email_id (for EMAIL) or contact_id (for ID of the contact),where you can directly pass the value of EMAIL and ID of the contact.   <br><br> Option 2 works for all identifierType, use email_id for EMAIL attribute, contact_id for ID of the contact, ext_id for EXT_ID attribute, phone_id for SMS attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute.',
      successStatus: 204,
      successDescription: 'Contact deleted',
    })
    .input(
      type({
        identifier: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'identifierType?': type(
          "'email_id' | 'contact_id' | 'ext_id' | 'phone_id' | 'whatsapp_id' | 'landline_number_id'",
        ),
      }),
    ),
  getContactsIdentifierCampaignStats: oc
    .route({
      method: 'GET',
      path: '/contacts/{identifier}/campaignStats',
      tags: ['Contacts'],
      summary: "Get email campaigns' statistics for a contact",
      description:
        'Retrieve email campaign statistics for a specific contact identified by email address or numeric ID. Statistics include messages sent, opens, clicks, hard/soft bounces, deliveries, unsubscriptions, complaints, and transactional attributes. By default, data covers the last 90 days; use startDate and endDate parameters (YYYY-MM-DD) to specify a custom range with a maximum span of 90 days.',
      successDescription: 'Contact campaign statistics informations',
    })
    .input(
      type({
        identifier: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'startDate?': type('string'),
        'endDate?': type('string'),
      }),
    )
    .output(
      type({
        'clicked?': type(
          type({
            campaignId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the campaign which generated the event'),
            links: type(
              type({
                count: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('Number of clicks on this link for the campaign'),
                eventTime: type('string').describe('UTC date-time of the event'),
                ip: type('string').describe('IP from which the user has clicked on the link'),
                url: type('string').describe('URL of the clicked link'),
              }),
            ).array(),
          }),
        ).array(),
        'complaints?': type(
          type({
            campaignId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the campaign which generated the event'),
            eventTime: type('string').describe('UTC date-time of the event'),
          }),
        ).array(),
        'delivered?': type(
          type({
            campaignId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the campaign which generated the event'),
            eventTime: type('string').describe('UTC date-time of the event'),
          }),
        ).array(),
        'hardBounces?': type(
          type({
            campaignId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the campaign which generated the event'),
            eventTime: type('string').describe('UTC date-time of the event'),
          }),
        ).array(),
        'messagesSent?': type(
          type({
            campaignId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the campaign which generated the event'),
            eventTime: type('string').describe('UTC date-time of the event'),
          }),
        ).array(),
        'opened?': type(
          type({
            campaignId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the campaign which generated the event'),
            count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of openings of the campaign'),
            eventTime: type('string').describe('UTC date-time of the event'),
            ip: type('string').describe('IP from which the user has opened the campaign'),
          }),
        ).array(),
        'softBounces?': type(
          type({
            campaignId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the campaign which generated the event'),
            eventTime: type('string').describe('UTC date-time of the event'),
          }),
        ).array(),
        'transacAttributes?': type(
          type({
            orderDate: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date of the order'),
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the order'),
            orderPrice: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Price of the order'),
          }),
        ).array(),
        'unsubscriptions?': type({
          adminUnsubscription: type(
            type({
              eventTime: type('string').describe('UTC date-time of the event'),
              'ip?': type('string').describe('IP from which the user has been unsubscribed'),
            }),
          )
            .array()
            .describe('Contact has been unsubscribed from the administrator'),
          userUnsubscription: type(
            type({
              campaignId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the campaign which generated the event'),
              eventTime: type('string').describe('UTC date-time of the event'),
              'ip?': type('string').describe('IP from which the user has unsubscribed'),
            }),
          )
            .array()
            .describe('Contact has unsubscribed via the unsubscription link in the email'),
        }),
      }).describe('Campaign Statistics for the contact'),
    ),
  postConversationsAgentOnlinePing: oc
    .route({
      method: 'POST',
      path: '/conversations/agentOnlinePing',
      tags: ['Conversations'],
      summary: "Sets agent's status to online for 2-3 minutes",
      description:
        "Sets the agent's status to online for 2-3 minutes. We recommend pinging this endpoint every minute for as long as the agent has to be considered online. You must provide either `agentId` alone, or all three of `agentEmail` + `agentName` + `receivedFrom`.",
      successStatus: 201,
      successDescription: 'Status of the agent was set successfully. Response body will be empty.',
    })
    .input(
      type({
        'agentEmail?': type('string.email').describe(
          "Agent's email address. When sending online pings from a standalone system, it's hard to maintain a 1-to-1 relationship between the users of both systems. In this case, an agent can be specified by their email address. If there's no agent with the specified email address in your Brevo organization, a dummy agent will be created automatically.",
        ),
        'agentId?': type('string').describe(
          'Agent ID. It can be found on the agent\'s page or received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a>. Alternatively, you can use `agentEmail` + `agentName` + `receivedFrom` instead (all 3 fields required).',
        ),
        'agentName?': type('string').describe("Agent's name."),
        'receivedFrom?': type('string').describe(
          'Mark your messages to distinguish messages created by you from the others.',
        ),
      }),
    ),
  postConversationsMessages: oc
    .route({
      method: 'POST',
      path: '/conversations/messages',
      tags: ['Conversations'],
      summary: 'Send a message as an agent',
      description:
        "Send a message as an agent to an existing visitor's conversation. You must provide either `agentId` alone, or all three of `agentEmail` + `agentName` + `receivedFrom` to identify the agent.",
      successDescription: 'Newly created message is returned as a response.',
    })
    .input(
      type({
        'agentEmail?': type('string.email').describe(
          "Agent's email address. When sending messages from a standalone system, it's hard to maintain a 1-to-1 relationship between the users of both systems. In this case, an agent can be specified by their email address.",
        ),
        'agentId?': type('string').describe(
          'Agent ID. It can be found on the agent\'s page or received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a>. Alternatively, you can use `agentEmail` + `agentName` + `receivedFrom` instead (all 3 fields required).',
        ),
        'agentName?': type('string').describe("Agent's name."),
        'receivedFrom?': type('string').describe(
          'Mark your messages to distinguish messages created by you from the others.',
        ),
        text: type('string').describe('Message text.'),
        visitorId: type('string').describe(
          'Visitor\'s ID received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a> or generated by you to <a href="https://developers.brevo.com/docs/customize-the-widget#identifying-existing-users">bind an existing user account to Conversations</a>.',
        ),
      }),
    )
    .output(ConversationsMessageSchema),
  getConversationsMessagesId: oc
    .route({
      method: 'GET',
      path: '/conversations/messages/{id}',
      tags: ['Conversations'],
      summary: 'Get a message',
      description: 'Retrieve a single message by its ID.',
      successDescription: 'Requested message is returned as a response.',
    })
    .input(type({ id: type('string') }))
    .output(ConversationsMessageSchema),
  putConversationsMessagesId: oc
    .route({
      method: 'PUT',
      path: '/conversations/messages/{id}',
      tags: ['Conversations'],
      summary: 'Update a message sent by an agent',
      description:
        'Update the text of a message sent by an agent. Only messages of type `agent` can be edited. The `text` and `html` fields of the message will be updated.',
      successDescription: 'Updated message is returned as a response.',
    })
    .input(type({ id: type('string'), text: type('string').describe('The new message text.') }))
    .output(ConversationsMessageSchema),
  deleteConversationsMessagesId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/messages/{id}',
      tags: ['Conversations'],
      summary: 'Delete a message sent by an agent',
      description:
        'Delete a message sent by an agent. Only messages of type `agent` can be deleted.',
      successStatus: 204,
      successDescription: 'The message was deleted from the conversation.',
    })
    .input(type({ id: type('string') })),
  postConversationsPushedMessages: oc
    .route({
      method: 'POST',
      path: '/conversations/pushedMessages',
      tags: ['Conversations'],
      summary: 'Send an automated message to a visitor',
      description:
        'Send an automated (pushed) message to a visitor on behalf of an agent. Example use cases: order status updates, announcing new features in your web app, etc.',
      successDescription: 'Newly created message is returned as a response.',
    })
    .input(
      type({
        'agentId?': type('string').describe(
          'Agent ID. It can be found on the agent\'s page or received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a>.',
        ),
        'groupId?': type('string').describe("Group ID. It can be found on the group's page."),
        text: type('string').describe('Message text.'),
        visitorId: type('string').describe(
          'Visitor\'s ID received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a> or generated by you to <a href="https://developers.brevo.com/docs/customize-the-widget#identifying-existing-users">bind an existing user account to Conversations</a>.',
        ),
      }),
    )
    .output(ConversationsMessageSchema),
  getConversationsPushedMessagesId: oc
    .route({
      method: 'GET',
      path: '/conversations/pushedMessages/{id}',
      tags: ['Conversations'],
      summary: 'Get an automated message',
      description: 'Retrieve a single automated (pushed) message by its ID.',
      successDescription: 'Requested message is returned as a response.',
    })
    .input(type({ id: type('string') }))
    .output(ConversationsMessageSchema),
  putConversationsPushedMessagesId: oc
    .route({
      method: 'PUT',
      path: '/conversations/pushedMessages/{id}',
      tags: ['Conversations'],
      summary: 'Update an automated message',
      description:
        'Update the text of an automated (pushed) message. The `text` and `html` fields of the message will be updated.',
      successDescription: 'Updated message is returned as a response.',
    })
    .input(type({ id: type('string'), text: type('string').describe('The new message text.') }))
    .output(ConversationsMessageSchema),
  deleteConversationsPushedMessagesId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/pushedMessages/{id}',
      tags: ['Conversations'],
      summary: 'Delete an automated message',
      description: 'Delete an automated (pushed) message by its ID.',
      successStatus: 204,
      successDescription: 'The message was deleted from the conversation.',
    })
    .input(type({ id: type('string') })),
  putConversationsVisitorGroup: oc
    .route({
      method: 'PUT',
      path: '/conversations/visitorGroup',
      tags: ['Conversations'],
      summary: 'Set visitor group assignment',
      description:
        'Assigns a visitor to a specific agent group or removes them from their current group.',
      successDescription: 'Visitor assigned to group',
    })
    .input(
      type({ groupId: type('unknown').describe('Group ID. It can be found on group’s page.') }),
    )
    .output(
      type({
        'groupId?': type('unknown').describe('group ID the visitor was assigned to'),
        'visitorId?': type('unknown').describe('visitor ID'),
      }),
    ),
  getCategories: oc
    .route({
      method: 'GET',
      path: '/categories',
      tags: ['Ecommerce'],
      summary: 'Return all your categories',
      description:
        'Retrieve a paginated list of all ecommerce categories stored in your Brevo account. Results are sorted by creation date in descending order by default, and can be filtered by category IDs, name, modification date, creation date, or deletion status. The response includes a `count` field with the total number of matching categories, and pagination defaults to 50 categories per page (maximum 100).',
      successDescription: 'All categories listed',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': type('string'),
        'modifiedSince?': type('string'),
        'createdSince?': type('string'),
        'isDeleted?': type('string'),
      }),
    )
    .output(
      type({
        categories: type(GetCategoryDetailsSchema).array(),
        count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of categories'),
      }),
    ),
  postCategories: oc
    .route({
      method: 'POST',
      path: '/categories',
      tags: ['Ecommerce'],
      summary: 'Create/Update a category',
      description:
        'Create a new ecommerce category or update an existing one, identified by the mandatory `id` field. When `updateEnabled` is set to `false` (the default), the endpoint performs an insert and returns `201`; if the category ID already exists, a `400` error is returned. When `updateEnabled` is `true`, the endpoint performs an upsert, returning `201` for a new category or `204` when an existing category is updated. The `name` field is mandatory for creation but optional for updates.',
      successStatus: 201,
      successDescription: 'Category created',
    })
    .input(
      type({
        'deletedAt?': type('string').describe(
          "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
        ),
        id: type('string').describe('Unique Category ID as saved in the shop\n'),
        'isDeleted?': type('boolean').describe("category deleted from the shop's database"),
        'name?': type('string').describe(
          '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
        ),
        'updateEnabled?': type('boolean').describe(
          'Facilitate to update the existing category in the same request (updateEnabled = true)',
        ),
        'url?': type('string').describe('URL to the category'),
      }),
    )
    .output(
      type({ 'id?': type('string').describe('ID of the category when a new category is created') }),
    ),
  postCategoriesBatch: oc
    .route({
      method: 'POST',
      path: '/categories/batch',
      tags: ['Ecommerce'],
      summary: 'Create categories in batch',
      description:
        'Create or update multiple ecommerce categories in a single request. The `categories` array accepts up to 100 category objects, each requiring a unique `id`. When `updateEnabled` is `false` (the default), all categories are inserted as new; if any ID already exists, a `400` error is returned. When `updateEnabled` is `true`, existing categories are updated and new ones are created via upsert. Duplicate IDs within the same request payload are rejected. The response returns the count of created and updated categories.',
      successStatus: 201,
      successDescription: 'Category created and updated',
    })
    .input(
      type({
        categories: type(
          type({
            'deletedAt?': type('string').describe(
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
            ),
            id: type('string').describe('Unique Category ID as saved in the shop\n'),
            'isDeleted?': type('boolean').describe("category deleted from the shop's database"),
            'name?': type('string').describe(
              '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
            ),
            'url?': type('string').describe('URL to the category'),
          }),
        )
          .array()
          .describe('array of categories objects'),
        'updateEnabled?': type('boolean').describe(
          'Facilitate to update the existing categories in the same request (updateEnabled = true)',
        ),
      }),
    )
    .output(
      type({
        'createdCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of the new created categories'),
        'updatedCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of the existing categories updated'),
      }),
    ),
  getCategoriesId: oc
    .route({
      method: 'GET',
      path: '/categories/{id}',
      tags: ['Ecommerce'],
      summary: 'Get a category details',
      description:
        'Retrieve the full details of a single ecommerce category by its unique ID. The response includes the category name, URL, creation and modification timestamps, and deletion status. Returns a `404` error if no category matches the provided ID.',
      successDescription: 'Category details',
    })
    .input(type({ id: type('string') }))
    .output(GetCategoryDetailsSchema),
  getCouponCollections: oc
    .route({
      method: 'GET',
      path: '/couponCollections',
      tags: ['Coupons'],
      summary: 'Get all your coupon collections',
      description:
        'Retrieve a paginated list of all coupon collections in your Brevo account. Results can be sorted by creation date, remaining coupons count, or expiration date, in ascending or descending order. Pagination defaults to 50 collections per page (maximum 100).',
      successDescription: 'Coupon collections',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'sort?': type("'asc' | 'desc'"),
        'sortBy?': type("'createdAt' | 'remainingCoupons' | 'expirationDate'"),
      }),
    )
    .output(GetCouponCollectionSchema),
  postCouponCollections: oc
    .route({
      method: 'POST',
      path: '/couponCollections',
      tags: ['Coupons'],
      summary: 'Create а coupon collection',
      description:
        'Create a new coupon collection with a name and a default coupon value. You can optionally set an expiration date in RFC3339 format and configure alert thresholds to receive email notifications when remaining coupons or remaining days before expiration fall below a specified number. The collection ID is auto-generated as a UUID and returned in the response.',
      successStatus: 201,
      successDescription: 'Coupon collection created',
    })
    .input(
      type({
        defaultCoupon: type('string').describe('Default coupons collection name'),
        'expirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
        ),
        name: type('string').describe('Name of the coupons collection'),
        'remainingCouponsAlert?': type('number.integer').describe(
          'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
        ),
        'remainingDaysAlert?': type('number.integer').describe(
          'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
        ),
      }),
    )
    .output(type({ id: type('string.uuid.v4').describe('The id of the created collection') })),
  getCouponCollectionsId: oc
    .route({
      method: 'GET',
      path: '/couponCollections/{id}',
      tags: ['Coupons'],
      summary: 'Get a coupon collection by id',
      description:
        'Retrieve the details of a single coupon collection by its UUID. The response includes the collection name, default coupon value, total and remaining coupon counts, and creation timestamp. Returns a `404` error if no collection matches the provided ID.',
      successDescription: 'Coupon collection',
    })
    .input(type({ id: type('string.uuid.v4') }))
    .output(GetCouponCollectionSchema),
  patchCouponCollectionsId: oc
    .route({
      method: 'PATCH',
      path: '/couponCollections/{id}',
      tags: ['Coupons'],
      summary: 'Update a coupon collection by id',
      description:
        'Update an existing coupon collection by its UUID. You can modify the default coupon value, set or remove the expiration date (pass `null` to remove), and configure or disable alert thresholds for remaining coupons or remaining days. Only the fields included in the request body are updated; omitted fields remain unchanged.',
      successDescription: 'Coupon collection updated',
    })
    .input(
      type({
        id: type('string.uuid.v4'),
        'defaultCoupon?': type('string').describe(
          'A default coupon to be used in case there are no coupons left',
        ),
        'expirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
        ),
        'remainingCouponsAlert?': type('number.integer').describe(
          'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
        ),
        'remainingDaysAlert?': type('number.integer').describe(
          'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
        ),
      }),
    )
    .output(
      type({
        defaultCoupon: type('string').describe('The default coupon of the collection'),
        id: type('string.uuid.v4').describe('The id of the collection'),
        name: type('string').describe('The name of the collection'),
      }),
    ),
  postCoupons: oc
    .route({
      method: 'POST',
      path: '/coupons',
      tags: ['Coupons'],
      summary: 'Create coupons for a coupon collection',
      description:
        'Add coupons to an existing coupon collection. The `coupons` array must contain between 1 and 10,000 unique coupon code strings, all associated with the specified `collectionId`. Coupon creation is processed asynchronously and a `204` status is returned immediately upon acceptance. Returns a `404` error if the specified coupon collection does not exist.',
      successStatus: 204,
      successDescription: 'Coupons creation in progress',
    })
    .input(
      type({
        collectionId: type('string.uuid.v4').describe(
          'The id of the coupon collection for which the coupons will be created',
        ),
        coupons: type(type(type('string').describe('Name of the coupon')).array())
          .and(type('1 <= unknown[] <= 10000'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    ),
  postEcommerceActivate: oc.route({
    method: 'POST',
    path: '/ecommerce/activate',
    tags: ['Ecommerce'],
    summary: 'Activate the eCommerce app',
    description: 'Getting access to Brevo eCommerce.',
    successDescription: 'eCommerce activation is in process, please wait for 5 minutes.',
  }),
  getEcommerceAttributionMetrics: oc
    .route({
      method: 'GET',
      path: '/ecommerce/attribution/metrics',
      tags: ['Ecommerce'],
      summary: 'Get attribution metrics for one or more Brevo campaigns or workflows',
      description:
        'Retrieve aggregated ecommerce attribution metrics for one or more Brevo email campaigns, SMS campaigns, or automation workflows. You can optionally filter by a date range using `periodFrom` and `periodTo` in RFC3339 format. The response includes per-source metrics (orders count, revenue, and average basket) as well as aggregated totals across all requested sources.',
    })
    .input(
      type({
        'periodFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'periodTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'emailCampaignId[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'smsCampaignId[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'automationWorkflowEmailId[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'automationWorkflowSmsId[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(
      type({
        results: type(ConversionSourceMetricsSchema)
          .array()
          .describe('List of conversion attribution metrics'),
        totals: type({
          averageBasket: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          ordersCount: 'number',
          revenue: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        }).describe('Attribution list aggregated totals'),
      }),
    ),
  getEcommerceAttributionMetricsConversionSourceConversionSourceId: oc
    .route({
      method: 'GET',
      path: '/ecommerce/attribution/metrics/{conversionSource}/{conversionSourceId}',
      tags: ['Ecommerce'],
      summary: 'Get detailed attribution metrics for a single Brevo campaign or workflow',
      description:
        'Retrieve detailed attribution metrics for a single Brevo campaign or automation workflow, identified by its conversion source type and ID. The response includes orders count, revenue, average basket value, and the number of new customers attributed to that specific campaign or workflow.',
    })
    .input(
      type({
        conversionSource: type(
          "'email_campaign' | 'sms_campaign' | 'automation_workflow_email' | 'automation_workflow_sms'",
        ),
        conversionSourceId: type('string'),
      }),
    )
    .output(type(ConversionSourceMetricsSchema).and(type({ newCustomersCount: 'number' }))),
  getEcommerceAttributionProductsConversionSourceConversionSourceId: oc
    .route({
      method: 'GET',
      path: '/ecommerce/attribution/products/{conversionSource}/{conversionSourceId}',
      tags: ['Ecommerce'],
      summary: 'Get attributed product sales for a single Brevo campaign or workflow',
      description:
        'Retrieve the list of products whose sales have been attributed to a specific Brevo campaign or automation workflow. Each product entry includes its ID, name, SKU, image URL, product URL, price, revenue, and orders count. The conversion source type must be one of `email_campaign`, `sms_campaign`, `automation_workflow_email`, or `automation_workflow_sms`.',
    })
    .input(
      type({
        conversionSource: type(
          "'email_campaign' | 'sms_campaign' | 'automation_workflow_email' | 'automation_workflow_sms'",
        ),
        conversionSourceId: type('string'),
      }),
    )
    .output(
      type({
        products: type(
          type({
            id: 'string',
            'imageUrl?': 'string',
            'name?': 'string',
            'ordersCount?': 'number.integer',
            'price?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'revenue?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'sku?': 'string',
            'url?': 'string',
          }),
        )
          .array()
          .describe('List of attributed products'),
      }),
    ),
  getEcommerceConfigDisplayCurrency: oc
    .route({
      method: 'GET',
      path: '/ecommerce/config/displayCurrency',
      tags: ['Ecommerce'],
      summary: 'Get the ISO 4217 compliant display currency code for your Brevo account',
      description:
        'Retrieve the ISO 4217 display currency code currently configured for your Brevo ecommerce account. This currency is used to display monetary values across the ecommerce dashboard and reports. Returns a `403` error if ecommerce is not activated on the account.',
    })
    .output(type({ code: type('string').describe('ISO 4217 compliant display currency code') })),
  postEcommerceConfigDisplayCurrency: oc
    .route({
      method: 'POST',
      path: '/ecommerce/config/displayCurrency',
      tags: ['Ecommerce'],
      summary: 'Set the ISO 4217 compliant display currency code for your Brevo account',
      description:
        'Set or update the ISO 4217 display currency code for your Brevo ecommerce account. This currency determines how monetary values are displayed in the ecommerce dashboard and reports. The provided currency code must be a valid ISO 4217 code; invalid codes result in a `422` error. Returns a `403` error if ecommerce is not activated on the account.',
    })
    .input(type({ code: type('string').describe('ISO 4217 compliant display currency code') }))
    .output(type({ code: type('string').describe('ISO 4217 compliant display currency code') })),
  getOrders: oc
    .route({
      method: 'GET',
      path: '/orders',
      tags: ['Ecommerce'],
      summary: 'Get order details',
      description: 'Get all the orders',
      successDescription: 'orders fetched successfully',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
        'secondarySortByModifiedAt?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'modifiedSince?': type('string'),
        'createdSince?': type('string'),
      }),
    ),
  postOrdersStatus: oc
    .route({
      method: 'POST',
      path: '/orders/status',
      tags: ['Ecommerce'],
      summary: 'Managing the status of the order',
      description: 'Manages the transactional status of the order',
      successStatus: 204,
      successDescription: 'Order Event posted',
    })
    .input(OrderSchema),
  postOrdersStatusBatch: oc
    .route({
      method: 'POST',
      path: '/orders/status/batch',
      tags: ['Ecommerce'],
      summary: 'Create orders in batch',
      description: 'Create multiple orders at one time instead of one order at a time',
      successStatus: 202,
      successDescription: 'batch id created',
    })
    .input(
      type({
        'historical?': type('boolean').describe(
          'Defines whether you want your orders to be considered as live data or as historical data (import of past data, synchronising data). True: orders will not trigger any automation workflows. False: orders will trigger workflows as usual.',
        ),
        'notifyUrl?': type('string').describe(
          'Webhook URL to receive the status of the batch request',
        ),
        orders: type(OrderSchema).array().describe('array of order objects'),
      }),
    )
    .output(
      type({
        batchId: type('number').describe('Batch ID of the request'),
        'count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of orders'),
      }),
    ),
  postPaymentsRequests: oc
    .route({
      method: 'POST',
      path: '/payments/requests',
      tags: ['Payments'],
      summary: 'Create a payment request',
      description:
        'Create a new payment request for a Brevo contact. The request requires a reference (displayed on the payment page), a contact ID, and a cart with currency and amount in cents. You can optionally configure a custom success redirect URL and enable email notifications with reminders. Returns the payment request ID and its public payment URL. A `403` error is returned if Brevo Payments is not activated or the account is not validated.',
      successStatus: 201,
      successDescription: 'Payment request created.',
    })
    .input(
      type({
        cart: CartSchema,
        'configuration?': ConfigurationSchema,
        contactId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Brevo ID of the contact requested to pay.\n'),
        'description?': type('string').describe('Description of payment request.\n'),
        'notification?': NotificationSchema,
        reference: type('string').describe(
          'Reference of the payment request, it will appear on the payment page.\n',
        ),
      }),
    )
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the object created'),
        'url?': type('string').describe('URL of the payment request created'),
      }),
    ),
  getPaymentsRequestsId: oc
    .route({
      method: 'GET',
      path: '/payments/requests/{id}',
      tags: ['Payments'],
      summary: 'Get payment request details',
      description:
        'Retrieve the details of a specific payment request by its ID. The response includes the reference, status (created, sent, reminderSent, or paid), cart details, notification configuration, contact ID, and the number of reminders sent. Returns a `404` error if no payment request matches the provided ID.',
      successDescription: 'Payment request details',
    })
    .input(type({ id: type('string') }))
    .output(
      type({
        cart: CartSchema,
        'configuration?': ConfigurationSchema,
        'contactId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Brevo ID of the contact requested to pay.\n'),
        notification: NotificationSchema,
        'numberOfRemindersSent?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('number of reminders sent.\n'),
        reference: type('string').describe(
          'Reference of the payment request, it will appear on the payment page.\n',
        ),
        status: type("'created' | 'sent' | 'reminderSent' | 'paid'").describe(
          'Status of the payment request.',
        ),
      }),
    ),
  deletePaymentsRequestsId: oc
    .route({
      method: 'DELETE',
      path: '/payments/requests/{id}',
      tags: ['Payments'],
      summary: 'Delete a payment request.',
      description:
        'Delete a payment request by its UUID. Once deleted, the payment request can no longer be accessed or paid. Returns a `404` error if no payment request matches the provided ID, and a `403` error if Brevo Payments is not activated or the account is not validated.',
      successStatus: 204,
      successDescription: 'Payment request deleted successfully.',
    })
    .input(type({ id: type('string.uuid') })),
  getProducts: oc
    .route({
      method: 'GET',
      path: '/products',
      tags: ['Ecommerce'],
      summary: 'Return all your products',
      description:
        'Retrieve a paginated list of all ecommerce products stored in your Brevo account. Results are sorted by creation date in descending order by default, and can be filtered by product IDs, name (minimum 3 characters), price range, category IDs, modification date, creation date, or deletion status. Use the `search` parameter to query across SKU, name, and ID simultaneously — results are prioritized as exact SKU match > SKU prefix match > name match > ID match. Pagination defaults to 50 products per page (maximum 1000), and the response includes a `count` field with the total number of matching products.',
      successDescription: 'All products listed',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': type('string'),
        'name?': type('string'),
        'price[lte]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price[gte]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price[lt]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price[gt]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price[eq]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price[ne]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'alternativePrice[lte]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'alternativePrice[gte]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'alternativePrice[lt]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'alternativePrice[gt]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'alternativePrice[eq]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'alternativePrice[ne]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'categories?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'modifiedSince?': type('string'),
        'createdSince?': type('string'),
        'sortByField?': type("'created_at' | 'name' | 'price' | 'id'"),
        'isDeleted?': type('string'),
      }),
    )
    .output(
      type({
        count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of products'),
        products: type(GetProductDetailsSchema).array(),
      }),
    ),
  postProducts: oc
    .route({
      method: 'POST',
      path: '/products',
      tags: ['Ecommerce'],
      summary: 'Create/Update a product',
      description:
        'Create a new ecommerce product or update an existing one, identified by the mandatory `id` field. When `updateEnabled` is `false` (the default), the endpoint inserts a new product and returns `201`; if the product ID already exists, a `400` error is returned. When `updateEnabled` is `true`, the endpoint performs an upsert, returning `201` for a new product or `204` for an update. The `name` field is mandatory for creation but optional for updates. Product images are downloaded, validated (max 5 MB, formats: jpeg, jpg, png, bmp, gif, webp), and re-hosted on S3. The `metaInfo` object supports up to 20 keys with a cumulative size limit of approximately 1000 KB.',
      successStatus: 201,
      successDescription: 'Product created',
    })
    .input(
      type({
        'brand?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Brand of the product'),
        'categories?': type('string[]').describe('Category ID-s of the product'),
        'deletedAt?': type('string').describe(
          "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
          .describe('Description of the product'),
        id: type('string').describe('Product ID for which you requested the details'),
        'imageUrl?': type('string').describe('Absolute URL to the cover image of the product'),
        'isDeleted?': type('boolean').describe("product deleted from the shop's database"),
        'metaInfo?': type({ '[string]': 'string | number.integer' }).describe(
          'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
        ),
        name: type('string').describe(
          '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
        ),
        'parentId?': type('string').describe('Parent product id of the product'),
        'price?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Price of the product'),
        'alternativePrice?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Alternative price of the product'),
        'sku?': type('string').describe('Product identifier from the shop'),
        'stock?': type('number').describe(
          "Current stock value of the product from the shop's database",
        ),
        'updateEnabled?': type('boolean').describe(
          'Facilitate to update the existing product in the same request (updateEnabled = true)',
        ),
        'url?': type('string').describe('URL to the product'),
      }),
    )
    .output(
      type({ 'id?': type('string').describe('ID of the product when a new product is created') }),
    ),
  postProductsBatch: oc
    .route({
      method: 'POST',
      path: '/products/batch',
      tags: ['Ecommerce'],
      summary: 'Create products in batch',
      description:
        'Create or update multiple ecommerce products in a single request. The `products` array accepts up to 100 product objects for creation (or up to 1000 when `updateEnabled` is `true` and the account has an increased limit). Each product requires a unique `id` and `name` (name is mandatory for creation only). When `updateEnabled` is `false`, all products are inserted as new; if any ID already exists, a `400` error is returned. When `updateEnabled` is `true`, existing products are updated and new ones are created via upsert. Duplicate IDs within the same request payload are rejected. The response returns the count of created and updated products.',
      successStatus: 201,
      successDescription: 'Products created and updated',
    })
    .input(
      type({
        products: type(
          type({
            'brand?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
              )
              .describe('Brand of the product'),
            'categories?': type('string[]').describe('Category ID-s of the product'),
            'deletedAt?': type('string').describe(
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
            ),
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'),
              )
              .describe('Description of the product'),
            id: type('string').describe('Product ID for which you requested the details'),
            'imageUrl?': type('string').describe('Absolute URL to the cover image of the product'),
            'isDeleted?': type('boolean').describe("product deleted from the shop's database"),
            'metaInfo?': type({ '[string]': 'string | number.integer' }).describe(
              'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
            ),
            name: type('string').describe(
              '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
            ),
            'parentId?': type('string').describe('Parent product id of the product'),
            'price?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Price of the product'),
            'alternativePrice?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Alternative price of the product'),
            'sku?': type('string').describe('Product identifier from the shop'),
            'stock?': type('number').describe(
              "Current stock value of the product from the shop's database",
            ),
            'url?': type('string').describe('URL to the product'),
          }),
        )
          .array()
          .describe('array of products objects'),
        'updateEnabled?': type('boolean').describe(
          'Facilitate to update the existing products in the same request (updateEnabled = true)',
        ),
      }),
    )
    .output(
      type({
        'createdCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of the new created products'),
        'updatedCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of the existing products updated'),
      }),
    ),
  getProductsId: oc
    .route({
      method: 'GET',
      path: '/products/{id}',
      tags: ['Ecommerce'],
      summary: "Get a product's details",
      description:
        'Retrieve the full details of a single ecommerce product by its unique ID. The response includes the product name, price, SKU, URL, image URLs (original and thumbnails), categories, stock level, meta information, creation and modification timestamps, and deletion status. Returns a `404` error if no product matches the provided ID.',
      successDescription: 'Product details',
    })
    .input(type({ id: type('string') }))
    .output(GetProductDetailsSchema),
  postProductsIdAlertsType: oc
    .route({
      method: 'POST',
      path: '/products/{id}/alerts/{type}',
      tags: ['Ecommerce'],
      summary: 'Create a product alert for a contact',
      description:
        'Register a contact to receive an alert for a specific product event, such as `back_in_stock`. At least one contact identifier (`ext_id`, `email`, or `sms`) must be provided; when multiple are given, priority is `ext_id` > `email` > `sms`. Returns a `404` error if the product ID does not exist, and a `403` error if product alerts are not enabled for the account.',
      successStatus: 204,
      successDescription: 'Product alert was created',
    })
    .input(
      type({
        id: type('string'),
        type: type("'back_in_stock'"),
        'contactIdentifiers?': type({
          'email?': type('string.email').describe('Email address of the contact'),
          'ext_id?': type('string').describe('Contact ID in your system'),
          'sms?': type('string').describe('Sms of the contact'),
        }),
      }),
    ),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      tags: ['Event'],
      summary: 'Get events',
      description: 'Retrieve a list of events filtered by various criteria.',
      successDescription: 'List of events and total count for pagination',
    })
    .input(
      type({
        'contact_id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ),
        'event_name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'object_type?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'startDate?': type('string'),
        'endDate?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(GetEventsListSchema),
  postEvents: oc
    .route({
      method: 'POST',
      path: '/events',
      tags: ['Event'],
      summary: 'Create an event',
      description: "Create an event to track a contact's interaction.",
      successStatus: 204,
      successDescription: 'Event posted',
    })
    .input(
      type({
        'contact_properties?': type({ '[string]': 'string | number | boolean' }).describe(
          'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
        ),
        'event_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'ISO 8601 timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
        ),
        event_name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters; only alphanumeric characters, hyphens (-), and underscores (_) are allowed.',
          ),
        'event_properties?': type({
          '[string]': type(type(type(type('string').or('number')).or('boolean')).or(type({}))).or(
            'unknown[]',
          ),
        }).describe(
          'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field types are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50KB.',
        ),
        identifiers: type({
          'contact_id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
            ),
          'email_id?': type('string').describe('Email Id associated with the event'),
          'ext_id?': type('string').describe('ext_id associated with the event'),
          'landline_number_id?': type('string').describe(
            'landline_number associated with the event',
          ),
          'phone_id?': type('string').describe('SMS associated with the event'),
          'whatsapp_id?': type('string').describe('whatsapp associated with the event'),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe(
            'Identifies the contact associated with the event. At least one identifier is required.',
          ),
        'object?': type({
          'identifiers?': type({
            'ext_id?': type('string').describe('External object ID'),
            'id?': type('string').describe('Internal object ID'),
          }).describe('Identifiers for the object.'),
          'type?': type('string').describe('Type of object (e.g., subscription, vehicle, etc.)'),
        }).describe(
          'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
        ),
      }),
    ),
  postEventsBatch: oc
    .route({
      method: 'POST',
      path: '/events/batch',
      tags: ['Event'],
      summary: 'Create events in batch',
      description: "Create multiple events to track contacts' interactions in a single request.",
      successStatus: 202,
      successDescription: 'Batch accepted - all events have been added to the processing queue',
    })
    .input(
      type({
        events: type(
          type({
            'contact_properties?': type({ '[string]': 'string | number.integer' }).describe(
              'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
            ),
            'event_date?': type('string').describe(
              'Timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
            ),
            event_name: type('string').describe(
              'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters, alphanumerical characters and - _ only.',
            ),
            'event_properties?': type({
              '[string]': type(type(type('string').or('number.integer')).or(type({}))).or(
                'unknown[]',
              ),
            }).describe(
              'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field type are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50Kb.',
            ),
            identifiers: type({
              'contact_id?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
                ),
              'email_id?': type('string').describe('Email Id associated with the event'),
              'ext_id?': type('string').describe('ext_id associated with the event'),
              'landline_number_id?': type('string').describe(
                'landline_number associated with the event',
              ),
              'phone_id?': type('string').describe('SMS associated with the event'),
              'whatsapp_id?': type('string').describe('whatsapp associated with the event'),
            })
              .narrow((data) => Object.keys(data).length >= 1)
              .describe(
                'Identifies the contact associated with the event. At least one identifier is required.',
              ),
            'object?': type({
              'identifiers?': type({
                'ext_id?': type('string').describe('External object ID'),
                'id?': type('string').describe('Internal object ID'),
              }).describe('Identifiers for the object.'),
              'type?': type('string').describe(
                'Type of object (e.g., subscription, vehicle, etc.)',
              ),
            }).describe(
              'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
            ),
          }),
        ).array(),
      }),
    )
    .output(BatchAcceptedResponseSchema),
  getInboundEvents: oc
    .route({
      method: 'GET',
      path: '/inbound/events',
      tags: ['Inbound Parsing'],
      summary: 'Get the list of all the events for the received emails.',
      description:
        'This endpoint will show the list of all the events for the received emails. When no date range is provided, the last 30 days of events are returned by default.',
      successDescription: 'List of events for received emails.',
    })
    .input(
      type({
        'sender?': type('string'),
        'startDate?': type('string'),
        'endDate?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(
      type({
        'events?': type(
          type({
            date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date when email was received on SMTP relay'),
            recipient: type('string.email').describe('Recipient’s email address'),
            sender: type('string.email').describe('Sender’s email address'),
            uuid: type('string.uuid').describe('UUID that can be used to fetch additional data'),
          }),
        ).array(),
      }),
    ),
  getInboundEventsUuid: oc
    .route({
      method: 'GET',
      path: '/inbound/events/{uuid}',
      tags: ['Inbound Parsing'],
      summary: 'Fetch all events history for one particular received email.',
      description:
        'This endpoint will show the list of all events history for one particular received email.',
      successDescription:
        'Detailed information and event history for the specified received email.',
    })
    .input(type({ uuid: type('string') }))
    .output(
      type({
        'attachments?': type(
          type({
            'contentId?': type('string').describe(
              'value of the Content-ID header of the attachment.',
            ),
            'contentLength?': type('number.integer').describe('size of the attachment in bytes'),
            'contentType?': type('string').describe(
              'value of the Content-Type header of the attachment',
            ),
            'name?': type('string').describe(
              'filename specified in the Content-Disposition header of the attachment',
            ),
          }),
        )
          .array()
          .describe(
            'List of attachments of the email. This will be present only after the processing is done.',
          ),
        'deliveredAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Date when email was delivered successfully to the client’s webhook'),
        'logs?': type(
          type({
            'date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date of the event'),
            'type?': type(
              "'received' | 'processed' | 'webhookFailed' | 'webhookDelivered'",
            ).describe('Type of the event'),
          }),
        )
          .array()
          .describe(
            'List of events/logs that describe the lifecycle of the email on the Brevo platform',
          ),
        'messageId?': type('string').describe(
          'Value of the Message-ID header. This will be present only after the processing is done.',
        ),
        'receivedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date when email was received on SMTP relay'),
        'recipient?': type('string.email').describe('Recipient’s email address'),
        'sender?': type('string.email').describe('Sender’s email address'),
        'subject?': type('string').describe(
          'Value of the Subject header. This will be present only after the processing is done.',
        ),
      }),
    ),
  getInboundAttachmentsDownloadToken: oc
    .route({
      method: 'GET',
      path: '/inbound/attachments/{downloadToken}',
      tags: ['Inbound Parsing'],
      summary: 'Retrieve inbound attachment with download token.',
      description: 'This endpoint will retrieve inbound attachment with download token.',
      successDescription: 'Attachment information',
    })
    .input(type({ downloadToken: type('string') })),
  getLoyaltyBalanceProgramsPidActiveBalance: oc
    .route({
      method: 'GET',
      path: '/loyalty/balance/programs/{pid}/active-balance',
      tags: ['Balance'],
      summary: 'Get Active Balances API',
      description: 'Returns Active Balances',
      successDescription: 'Successful retrieval of active balances',
    })
    .input(
      type({
        pid: type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sortField?': type("'createdAt'"),
        'sort?': type("'asc' | 'desc'"),
        contactId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        balanceDefinitionId: type('string.uuid'),
        'includeInternal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Total number of active balances.'),
        'loyaltyProgramId?': type('string.uuid').describe(
          'Unique identifier of the loyalty program.',
        ),
        'contactId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unique identifier of the contact.'),
        'balanceDefinitionId?': type('string.uuid').describe(
          'Unique identifier of the balance definition.',
        ),
        'activeBalances?': type(
          type({
            'id?': type('string.uuid').describe('Unique identifier of the balance entry.'),
            'amount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Current balance amount.'),
            'createdAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp when the balance was created.'),
            'expiresAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp when the balance expires (if applicable).'),
          }),
        )
          .array()
          .describe('List of active balances.'),
      }).describe('Active balance response for a specific contact and balance definition.'),
    ),
  getLoyaltyBalanceProgramsPidBalanceDefinitions: oc
    .route({
      method: 'GET',
      path: '/loyalty/balance/programs/{pid}/balance-definitions',
      tags: ['Balance'],
      summary: 'Get balance definition list',
      description: 'Returns balance definition page',
      successDescription: 'Successful retrieval of balance definition page',
    })
    .input(
      type({
        pid: type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sortField?': type("'name' | 'created_at' | 'updated_at'"),
        'sort?': type("'asc' | 'desc'"),
        'version?': type("'active' | 'draft'"),
      }),
    )
    .output(
      type({
        'items?': type(BalanceDefinitionSchema).array().describe('list of balance definitions'),
      }),
    ),
  postLoyaltyBalanceProgramsPidBalanceDefinitions: oc
    .route({
      method: 'POST',
      path: '/loyalty/balance/programs/{pid}/balance-definitions',
      tags: ['Balance'],
      summary: 'Create balance definition',
      description: 'Creates balance definition and returns information',
      successDescription: 'Successful creation of balance definition',
    })
    .input(
      type({
        pid: type('string.uuid'),
        'balanceAvailabilityDurationModifier?': type(
          "'noModification' | 'startOfPeriod' | 'endOfPeriod'",
        ).describe('Defines when the balance expires within the selected duration.'),
        'balanceAvailabilityDurationUnit?': type("'day' | 'week' | 'month' | 'year'").describe(
          'Unit of time for balance validity.',
        ),
        'balanceAvailabilityDurationValue?': type('number.integer').describe(
          'Number of time units before the balance expires.',
        ),
        'balanceExpirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          'Fixed expiration date (`dd/mm` format) as an alternative to duration-based expiry.',
        ),
        'balanceOptionAmountOvertakingStrategy?': type("'strict' | 'partial'").describe(
          'Defines whether partial credit is allowed when reaching max balance.',
        ),
        'balanceOptionCreditRounding?': type("'lower' | 'upper' | 'natural'").describe(
          'Defines rounding strategy for credit transactions.',
        ),
        'balanceOptionDebitRounding?': type("'lower' | 'upper' | 'natural'").describe(
          'Defines rounding strategy for debit transactions.',
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Short description of the balance definition.'),
        'imageRef?': type('string').describe('URL of an optional image reference.'),
        'maxAmount?': type('number').describe('Maximum allowable balance amount.'),
        'maxCreditAmountLimit?': type('number').describe('Maximum credit allowed per operation.'),
        'maxDebitAmountLimit?': type('number').describe('Maximum debit allowed per operation.'),
        'meta?': type({
          'isInternal?': type('boolean').describe(
            'Indicates whether the balance definition is internal.',
          ),
          '+': 'delete',
        }).describe('Additional metadata for the balance definition.'),
        'minAmount?': type('number').describe('Minimum allowable balance amount.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Name of the balance definition.'),
        unit: type
          .enumerated(
            'POINTS',
            'EUR',
            'USD',
            'MXN',
            'GBP',
            'INR',
            'CAD',
            'SGD',
            'RON',
            'JPY',
            'MYR',
            'CLP',
            'PEN',
            'MAD',
            'AUD',
            'CHF',
            'BRL',
          )
          .describe('Unit of balance measurement.'),
      }),
    )
    .output(BalanceDefinitionSchema),
  getLoyaltyBalanceProgramsPidBalanceDefinitionsBdid: oc
    .route({
      method: 'GET',
      path: '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}',
      tags: ['Balance'],
      summary: 'Get balance definition',
      description: 'Returns balance definition',
      successDescription: 'Successful retrieval of balance definition',
    })
    .input(
      type({
        pid: type('string.uuid'),
        bdid: type('string.uuid'),
        'version?': type("'active' | 'draft'"),
      }),
    )
    .output(BalanceDefinitionSchema),
  putLoyaltyBalanceProgramsPidBalanceDefinitionsBdid: oc
    .route({
      method: 'PUT',
      path: '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}',
      tags: ['Balance'],
      summary: 'Update balance definition',
      description: 'Updates Balance definition',
      successDescription: 'Successful update of balance definition',
    })
    .input(
      type({
        pid: type('string.uuid'),
        bdid: type('string.uuid'),
        'balanceAvailabilityDurationModifier?': type(
          "'noModification' | 'startOfPeriod' | 'endOfPeriod'",
        ).describe('Defines when the balance expires within the selected duration.'),
        'balanceAvailabilityDurationUnit?': type("'day' | 'week' | 'month' | 'year'").describe(
          'Unit of time for balance validity.',
        ),
        'balanceAvailabilityDurationValue?': type('number.integer').describe(
          'Number of time units before the balance expires.',
        ),
        'balanceExpirationDate?': type('string').describe(
          'Expiration date (`dd/mm` format) or empty if not applicable.',
        ),
        'balanceOptionAmountOvertakingStrategy?': type("'strict' | 'partial'").describe(
          'Defines whether partial credit is allowed when reaching max balance.',
        ),
        'balanceOptionCreditRounding?': type("'lower' | 'upper' | 'natural'").describe(
          'Rounding strategy for credit transactions.',
        ),
        'balanceOptionDebitRounding?': type("'lower' | 'upper' | 'natural'").describe(
          'Rounding strategy for debit transactions.',
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Short description of the balance definition.'),
        'imageRef?': type('string').describe('URL of an optional image reference.'),
        'maxAmount?': type('number').describe('Maximum allowable balance amount.'),
        'maxCreditAmountLimit?': type('number').describe('Maximum credit allowed per operation.'),
        'maxDebitAmountLimit?': type('number').describe('Maximum debit allowed per operation.'),
        'meta?': type({
          'isInternal?': type('boolean').describe(
            'Indicates whether the balance definition is internal.',
          ),
          '+': 'delete',
        }).describe('Optional metadata for the balance definition.'),
        'minAmount?': type('number').describe('Minimum allowable balance amount.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Name of the balance definition.'),
        unit: type
          .enumerated(
            'POINTS',
            'EUR',
            'USD',
            'MXN',
            'GBP',
            'INR',
            'CAD',
            'SGD',
            'RON',
            'JPY',
            'MYR',
            'CLP',
            'PEN',
            'MAD',
            'AUD',
            'CHF',
            'BRL',
          )
          .describe('Unit of balance measurement.'),
      }),
    )
    .output(BalanceDefinitionSchema),
  deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdid: oc
    .route({
      method: 'DELETE',
      path: '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}',
      tags: ['Balance'],
      summary: 'Delete balance definition',
      description: 'Delete Balance definition',
      successStatus: 204,
      successDescription: 'Successful deletion of balance definition',
    })
    .input(type({ pid: type('string.uuid'), bdid: type('string.uuid') })),
  postLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimits: oc
    .route({
      method: 'POST',
      path: '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}/limits',
      tags: ['Balance'],
      summary: 'Create balance limits',
      description: 'Creates balance limit and sends the created UUID along with the data',
      successDescription: 'Successful creation of balance limit',
    })
    .input(
      type({
        pid: type('string.uuid'),
        bdid: type('string.uuid'),
        constraintType: type("'transaction' | 'amount'").describe(
          'Defines whether the limit applies to transaction count or amount.',
        ),
        durationUnit: type("'day' | 'week' | 'month' | 'year'").describe(
          'Unit of time for which the limit is applicable.',
        ),
        durationValue: type('number.integer').describe(
          'Number of time units for the balance limit.',
        ),
        'slidingSchedule?': type('boolean').describe(
          'Determines if the limit resets on a rolling schedule.',
        ),
        transactionType: type("'credit' | 'debit'").describe(
          'Specifies whether the limit applies to credit or debit transactions.',
        ),
        value: type('number.integer').describe(
          'Maximum allowed value for the specified constraint type.',
        ),
      }),
    )
    .output(BalanceLimitSchema),
  getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlid: oc
    .route({
      method: 'GET',
      path: '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}/limits/{blid}',
      tags: ['Balance'],
      summary: 'Get balance limits',
      description: 'Fetches balance limits and send the created UUID along with the data',
      successDescription: 'Successful retrieval of balance limit',
    })
    .input(
      type({
        pid: type('string.uuid'),
        bdid: type('string.uuid'),
        blid: type('string.uuid'),
        'version?': type("'active' | 'draft'"),
      }),
    )
    .output(BalanceLimitSchema),
  putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlid: oc
    .route({
      method: 'PUT',
      path: '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}/limits/{blid}',
      tags: ['Balance'],
      summary: 'Updates balance limit',
      description: 'Updates balance limit',
      successDescription: 'Successful update of balance limit',
    })
    .input(
      type({
        pid: type('string.uuid'),
        bdid: type('string.uuid'),
        blid: type('string.uuid'),
        constraintType: type("'transaction' | 'amount'").describe(
          'Defines whether the limit applies to transaction count or amount.',
        ),
        durationUnit: type("'day' | 'week' | 'month' | 'year'").describe(
          'Unit of time for which the limit is applicable.',
        ),
        durationValue: type('number.integer').describe(
          'Number of time units for the balance limit.',
        ),
        'slidingSchedule?': type('boolean').describe(
          'Determines if the limit resets on a rolling schedule.',
        ),
        transactionType: type("'credit' | 'debit'").describe(
          'Specifies whether the limit applies to credit or debit transactions.',
        ),
        value: type('number.integer').describe(
          'Maximum allowed value for the specified constraint type.',
        ),
      }),
    )
    .output(BalanceLimitSchema),
  deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlid: oc
    .route({
      method: 'DELETE',
      path: '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}/limits/{blid}',
      tags: ['Balance'],
      summary: 'Delete balance limit',
      description: 'Delete balance limit',
      successStatus: 204,
      successDescription: 'Successful deletion of balance definition',
    })
    .input(
      type({ pid: type('string.uuid'), bdid: type('string.uuid'), blid: type('string.uuid') }),
    ),
  getLoyaltyBalanceProgramsPidContactBalances: oc
    .route({
      method: 'GET',
      path: '/loyalty/balance/programs/{pid}/contact-balances',
      tags: ['Balance'],
      summary: 'Get balance list',
      description:
        'Returns contact balances for a given balance definition across all subscriptions.',
      successDescription: 'Successful retrieval of contact balance',
    })
    .input(
      type({
        pid: type('string.uuid'),
        'includeInternal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sort?': type("'asc' | 'desc'"),
        'sortField?': type("'updatedAt' | 'value'"),
        balanceDefinitionId: type('string.uuid'),
      }),
    )
    .output(
      type({
        'balanceDefinitionId?': 'string',
        'balances?': type(
          type({
            'contactId?': 'number.integer',
            'loyaltySubscriptionId?': 'string',
            'updatedAt?': 'string',
            'value?': 'number',
          }),
        ).array(),
        'count?': 'number.integer',
        'loyaltyProgramId?': 'string',
      }),
    ),
  postLoyaltyBalanceProgramsPidCreateOrder: oc
    .route({
      method: 'POST',
      path: '/loyalty/balance/programs/{pid}/create-order',
      tags: ['Balance'],
      summary: 'Create balance order',
      description: 'Returns created order',
      successDescription: 'Successful creation of order',
    })
    .input(
      type({
        pid: type('string.uuid'),
        amount: type('number').describe('Order amount (must be non-zero).'),
        balanceDefinitionId: type('string').describe(
          'Unique identifier (UUID) of the associated balance definition.',
        ),
        contactId: type('number.integer >= 1').describe(
          'Unique identifier of the contact placing the order (must be ≥ 1).',
        ),
        dueAt: type('string').describe('RFC3339 timestamp specifying when the order is due.'),
        'expiresAt?': type('string').describe(
          'Optional RFC3339 timestamp defining order expiration.',
        ),
        'meta?': type('unknown').describe('Optional metadata associated with the order.'),
        source: type("'engine' | 'user'").describe('Specifies the origin of the order.'),
      }),
    )
    .output(
      type({
        amount: type('number').describe('Order amount (must not be zero).'),
        'balanceDefinitionId?': type('string').describe(
          'Optional unique identifier (UUID) of the associated balance definition.',
        ),
        contactId: type('number.integer >= 1').describe(
          'Unique identifier of the contact placing the order (must be ≥ 1).',
        ),
        createdAt: type('string').describe(
          'RFC3339 timestamp indicating when the order was created.',
        ),
        dueAt: type('string').describe(
          'RFC3339 timestamp specifying when the order is due in the future.',
        ),
        'expiresAt?': type('string').describe(
          'Optional RFC3339 timestamp defining order expiration in the future.',
        ),
        'id?': type('string').describe('Unique identifier for the balance order.'),
        loyaltyProgramId: type('string').describe(
          'Unique identifier of the loyalty program associated with the order.',
        ),
        'meta?': type('unknown').describe('Optional metadata associated with the order.'),
        'processedAt?': type('string').describe(
          'Optional RFC3339 timestamp indicating when the order was processed.',
        ),
        'transactionid?': type('string').describe(
          'Optional reference to the associated transaction ID.',
        ),
        updatedAt: type('string').describe(
          'RFC3339 timestamp indicating the last update to the order.',
        ),
      }).describe(
        'Represents an order linked to a balance definition, including amount, due date, and transaction details.',
      ),
    ),
  getLoyaltyBalanceProgramsPidSubscriptionsCidBalances: oc
    .route({
      method: 'GET',
      path: '/loyalty/balance/programs/{pid}/subscriptions/{cid}/balances',
      tags: ['Balance'],
      summary: 'Get subscription balances',
      description: 'Returns subscription balances',
      successDescription: 'Successful retrieval of contact balance',
    })
    .input(
      type({
        cid: type('string'),
        pid: type('string.uuid'),
        'includeInternal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'loyaltyProgramId?': type('string.uuid').describe(
          'Unique identifier of the loyalty program.',
        ),
        'contactId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unique identifier of the contact.'),
        'balance?': type(
          type({
            'balanceDefinitionId?': type('string.uuid').describe('Balance definition ID.'),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Aggregate balance value for this definition.'),
          }),
        )
          .array()
          .describe('Aggregate balance per balance definition.'),
      }),
    ),
  postLoyaltyBalanceProgramsPidSubscriptionsCidBalances: oc
    .route({
      method: 'POST',
      path: '/loyalty/balance/programs/{pid}/subscriptions/{cid}/balances',
      tags: ['Balance'],
      summary: 'Create subscription balances',
      description: 'Creates a balance for a contact',
      successDescription: 'Successful creation of balance',
    })
    .input(
      type({
        pid: type('string.uuid'),
        cid: type('string.uuid'),
        balanceDefinitionId: type('string').describe(
          'Unique identifier (UUID) of the balance definition associated with the new balance.',
        ),
      }),
    )
    .output(
      type({
        'id?': type('string.uuid').describe('Unique identifier for the balance.'),
        'amount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The current amount available in the balance.'),
        'loyaltyProgramId?': type('string.uuid').describe('Loyalty program ID.'),
        'organizationId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Organization ID.'),
        'contactId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Contact ID.'),
        'balanceDefinitionId?': type('string.uuid').describe('Balance definition ID.'),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp of when the balance was created.'),
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Expiration timestamp of the balance.'),
        'consumedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp of when the balance was last consumed.'),
      }),
    ),
  getLoyaltyBalanceProgramsPidTransactionHistory: oc
    .route({
      method: 'GET',
      path: '/loyalty/balance/programs/{pid}/transaction-history',
      tags: ['Balance'],
      summary: 'Get Transaction History API',
      description: 'Returns transaction history',
      successDescription: 'Successful retrieval of transaction history',
    })
    .input(
      type({
        pid: type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sortField?': type("'createdAt'"),
        'sort?': type("'asc' | 'desc'"),
        contactId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        balanceDefinitionId: type('string.uuid'),
        'status?': type("'draft' | 'completed' | 'rejected' | 'cancelled' | 'expired'"),
        'transactionType?': type("'credit' | 'debit'"),
        'loyaltySubscriptionId?': type('string'),
      }),
    )
    .output(
      type({
        'balanceDefinitionId?': type('string').describe(
          'Unique identifier of the associated balance definition.',
        ),
        'contactId?': type('number.integer').describe(
          'Unique identifier of the contact related to the transactions.',
        ),
        'count?': type('number.integer').describe('Total number of transactions in the history.'),
        'loyaltyProgramId?': type('string').describe(
          'Unique identifier of the associated loyalty program.',
        ),
        'transactionHistory?': type(
          type({
            'amount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The transaction amount.'),
            'transactionType?': type("'credit' | 'debit'").describe('The type of the transaction.'),
            'balanceExpirationDate?': type('string').describe(
              'Expiration date of the balance associated with this transaction.',
            ),
            'cancelledAt?': type('string').describe(
              'Timestamp when the transaction was canceled, if applicable.',
            ),
            'completedAt?': type('string').describe(
              'Timestamp when the transaction was successfully completed.',
            ),
            'createdAt?': type('string').describe('Timestamp when the transaction was initiated.'),
            'id?': type('string').describe('Unique identifier of the transaction.'),
            'meta?': type('unknown').describe('Optional metadata associated with the transaction.'),
            'rejectReason?': type('string').describe(
              'Reason for rejection, if the transaction was declined.',
            ),
            'rejectedAt?': type('string').describe('Timestamp when the transaction was rejected.'),
            'status?': type('string').describe(
              'Current status of the transaction (e.g., pending, completed, rejected).',
            ),
          }).describe(
            'Represents a record of a past transaction, including status and key timestamps.',
          ),
        )
          .array()
          .describe('List of past transactions associated with the balance.'),
      }).describe(
        'Response containing transaction history details for a specific balance and contact.',
      ),
    ),
  postLoyaltyBalanceProgramsPidTransactions: oc
    .route({
      method: 'POST',
      path: '/loyalty/balance/programs/{pid}/transactions',
      tags: ['Balance'],
      summary: 'Create new transaction',
      description: 'Creates new transaction and returns information',
      successDescription: 'Transaction created successfully',
    })
    .input(
      type({
        pid: type('string.uuid'),
        amount: type('number').describe(
          'Transaction amount. A positive value creates a credit transaction and a negative value creates a debit transaction (unless transactionType is explicitly provided).',
        ),
        'transactionType?': type("'credit' | 'debit'").describe(
          'Explicit transaction type. If not provided, the type is inferred from the sign of the amount (positive = credit, negative = debit).',
        ),
        balanceDefinitionId: type('string.uuid').describe(
          'Unique identifier (UUID) of the associated balance definition.',
        ),
        'contactId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'Unique identifier of the contact involved in the transaction. Required unless `LoyaltySubscriptionId` is provided.',
          ),
        'LoyaltySubscriptionId?': type('string').describe(
          'Unique identifier for the loyalty subscription. Required unless `contactId` is provided.',
        ),
        'meta?': type('unknown').describe('Optional metadata associated with the transaction.'),
        'ttl?': type('number.integer >= 10').describe(
          'Time-to-live for the transaction in seconds. Must be at least 10 seconds if provided.',
        ),
        'eventTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Timestamp specifying when the transaction event occurred (ISO 8601 / RFC 3339 format).',
        ),
        'autoComplete?': type('boolean').describe(
          'Whether the transaction should be automatically completed.',
        ),
        'balanceExpiryInMinutes?': type('number.integer >= 1').describe(
          'Expiry time for the balance in minutes. Must be greater than 0 if provided. Only applicable when autoComplete is true.',
        ),
      }),
    )
    .output(TransactionSchema),
  postLoyaltyBalanceProgramsPidTransactionsTidCancel: oc
    .route({
      method: 'POST',
      path: '/loyalty/balance/programs/{pid}/transactions/{tid}/cancel',
      tags: ['Balance'],
      summary: 'Cancel transaction',
      description: 'Cancels transaction',
      successDescription: 'Transaction information',
    })
    .input(type({ pid: type('string.uuid'), tid: type('string.uuid') }))
    .output(TransactionSchema),
  postLoyaltyBalanceProgramsPidTransactionsTidComplete: oc
    .route({
      method: 'POST',
      path: '/loyalty/balance/programs/{pid}/transactions/{tid}/complete',
      tags: ['Balance'],
      summary: 'Complete transaction',
      description: 'Completes transaction',
      successDescription: 'Transaction information',
    })
    .input(type({ pid: type('string.uuid'), tid: type('string.uuid') }))
    .output(TransactionSchema),
  getLoyaltyConfigPrograms: oc
    .route({
      method: 'GET',
      path: '/loyalty/config/programs',
      tags: ['Program'],
      summary: 'Get loyalty program list',
      description: 'Returns list of loyalty programs',
      successDescription: 'Loyalty Program page',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort_field?': type("'name' | 'created_at' | 'updated_at'"),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(
      type({ 'items?': type(LoyaltyProgramSchema).array().describe('Loyalty Program list') }),
    ),
  postLoyaltyConfigPrograms: oc
    .route({
      method: 'POST',
      path: '/loyalty/config/programs',
      tags: ['Program'],
      summary: 'Create loyalty program',
      description: 'Creates loyalty program',
      successDescription: 'Successfully created loyalty program.',
    })
    .input(
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Optional description of the loyalty program (max 256 chars).'),
        'documentId?': type('string').describe('Optional unique document ID.'),
        'meta?': type({ '[string]': 'unknown' }).describe(
          'Optional metadata related to the loyalty program.',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Required name of the loyalty program (max 128 chars).'),
      }),
    )
    .output(LoyaltyProgramSchema),
  getLoyaltyConfigProgramsPid: oc
    .route({
      method: 'GET',
      path: '/loyalty/config/programs/{pid}',
      tags: ['Program'],
      summary: 'Get loyalty program Info',
      description: 'Returns loyalty program',
      successDescription: 'Successfully retrieved loyalty program.',
    })
    .input(type({ pid: type('string.uuid') }))
    .output(LoyaltyProgramSchema),
  putLoyaltyConfigProgramsPid: oc
    .route({
      method: 'PUT',
      path: '/loyalty/config/programs/{pid}',
      tags: ['Program'],
      summary: 'Update loyalty program',
      description: 'Updates loyalty program',
      successDescription: 'Successfully updated loyalty program.',
    })
    .input(
      type({
        pid: type('string.uuid'),
        'description?': type('string').describe('Loyalty Program description'),
        'meta?': type({}).describe('Loyalty Program meta data'),
        name: type('string').describe('Loyalty Program name'),
      }),
    )
    .output(LoyaltyProgramSchema),
  deleteLoyaltyConfigProgramsPid: oc
    .route({
      method: 'DELETE',
      path: '/loyalty/config/programs/{pid}',
      tags: ['Program'],
      summary: 'Delete Loyalty Program',
      description: 'Deletes Loyalty Program',
      successStatus: 204,
      successDescription: 'Successfully deleted loyalty program.',
    })
    .input(type({ pid: type('string.uuid') })),
  patchLoyaltyConfigProgramsPid: oc
    .route({
      method: 'PATCH',
      path: '/loyalty/config/programs/{pid}',
      tags: ['Program'],
      summary: 'Partially update loyalty program',
      description: 'Partially updates loyalty program',
      successDescription: 'Successfully updated loyalty program.',
    })
    .input(
      type({
        pid: type('string.uuid'),
        'description?': type('string').describe('Loyalty Program description'),
        'meta?': type({}).describe('Loyalty Program meta data'),
        'name?': type('string').describe('Loyalty Program name'),
      }),
    )
    .output(LoyaltyProgramSchema),
  getLoyaltyConfigProgramsPidAccountInfo: oc
    .route({
      method: 'GET',
      path: '/loyalty/config/programs/{pid}/account-info',
      tags: ['Program'],
      summary: 'Get Subscription Data',
      description:
        'Get Information of balances, tiers, rewards and subscription members for a subscription',
      successDescription: 'Successfully retrieved subscription info.',
    })
    .input(
      type({
        pid: type('string.uuid'),
        'contactId?': type('string'),
        'params?': type('string'),
        'loyaltySubscriptionId?': type('string'),
        'includeInternal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'balance?': type({
          'balances?': type(
            type({
              'balanceDefinitionId?': type('string').describe(
                'Unique identifier for the balance definition).',
              ),
              'balanceDefinitionName?': type('string').describe('Name of the balance definition.'),
              'value?': type('number').describe('The amount of the balance.'),
            }),
          )
            .array()
            .describe('List of balance details associated with the contact.'),
          'contactId?': type('number.integer').describe('Unique identifier of the contact.'),
          'loyaltyProgramId?': type('string').describe('Unique identifier of the loyalty program.'),
        }).describe('Balance details for the subscription.'),
        'loyaltyProgramName?': type('string').describe('Name of the loyalty program.'),
        'members?': type(
          type({
            'createdAt?': type('string').describe('Timestamp when the member was created.'),
            'memberContactId?': type('number.integer').describe('Unique identifier of the member.'),
            'updatedAt?': type('string').describe('Timestamp when the member was last updated.'),
          }),
        )
          .array()
          .describe('List of members associated with the subscription.'),
        'membership?': type({
          'createdAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the subscription was created.'),
          'loyaltySubscriptionId?': type('string').describe(
            'Unique identifier of the loyalty subscription.',
          ),
          'updatedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the subscription was last updated.'),
        }).describe(
          'Membership details of the subscription. Returned when the subscription could be resolved from the provided `contactId` or `loyaltySubscriptionId`.',
        ),
        'reward?': type(
          type({
            'code?': type('string').describe('Reward code assigned to the contact.'),
            'contactId?': type('number.integer').describe('Unique identifier of the contact.'),
            'createdAt?': type('string').describe('Timestamp when the reward was created.'),
            'expirationDate?': type('string').describe('Expiration date of the reward.'),
            'id?': type('string').describe('Unique identifier of the reward.'),
            'loyaltyProgramId?': type('string').describe(
              'Unique identifier of the loyalty program.',
            ),
            'meta?': type({ '[string]': 'unknown' }).describe(
              'Additional metadata related to the reward.',
            ),
            'publicDescription?': type('string').describe(
              'Customer-facing description of the reward, as configured on the reward definition.',
            ),
            'rewardId?': type('string').describe('Unique identifier of the reward definition.'),
            'rewardName?': type('string').describe(
              'Customer-facing name of the reward. Falls back to the internal reward name when no public name is set.',
            ),
            'unit?': type
              .enumerated(
                'PERCENT',
                'EUR',
                'USD',
                'MXN',
                'GBP',
                'INR',
                'CAD',
                'SGD',
                'RON',
                'JPY',
                'MYR',
                'CLP',
                'PEN',
                'MAD',
                'AUD',
                'CHF',
                'BRL',
              )
              .describe(
                "Unit the reward's value is expressed in — one of the currency codes listed below, or PERCENT. Omitted when the reward has no unit (e.g. free-product rewards).",
              ),
            'updatedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp when the reward was last updated.'),
            'validFrom?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date from which the voucher becomes valid.'),
            'value?': type('number').describe(
              "The value recorded when this reward was attributed to the contact — a snapshot, not necessarily the reward's current configured value. Omitted when not set.",
            ),
          }),
        )
          .array()
          .describe('List of rewards associated with the subscription.'),
        'tier?': type(
          type({
            'contactId?': type('number.integer').describe('Unique identifier of the contact.'),
            'createdAt?': type('string').describe('Timestamp when the tier was assigned.'),
            'groupId?': type('string').describe(
              'Unique identifier of the group associated with the tier.',
            ),
            'groupName?': type('string').describe('Name of the group associated with the tier.'),
            'loyaltyProgramId?': type('string').describe(
              'Unique identifier of the loyalty program.',
            ),
            'meta?': type({ '[string]': 'unknown' }).describe(
              'Additional metadata related to the tier.',
            ),
            'tierId?': type('string').describe('Unique identifier of the tier.'),
            'tierName?': type('string').describe('Name of the tier.'),
            'updatedAt?': type('string').describe('Timestamp when the tier was last updated'),
          }),
        )
          .array()
          .describe('List of tier assignments for the subscription.'),
      }),
    ),
  deleteLoyaltyConfigProgramsPidContactCid: oc
    .route({
      method: 'DELETE',
      path: '/loyalty/config/programs/{pid}/contact/{cid}',
      tags: ['Program'],
      summary: 'Delete subscription',
      description: 'Delete subscription for a contact',
      successStatus: 204,
      successDescription: 'Successfully deleted subscription.',
    })
    .input(
      type({
        pid: type('string.uuid'),
        cid: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postLoyaltyConfigProgramsPidPublish: oc
    .route({
      method: 'POST',
      path: '/loyalty/config/programs/{pid}/publish',
      tags: ['Program'],
      summary: 'Publish loyalty program',
      description: 'Publishes loyalty program',
      successDescription: 'Successfully published loyalty program.',
    })
    .input(type({ pid: type('string.uuid') })),
  postLoyaltyConfigProgramsPidSubscriptionMembers: oc
    .route({
      method: 'POST',
      path: '/loyalty/config/programs/{pid}/subscription-members',
      tags: ['Program'],
      summary: 'Create subscription member',
      description: 'Add member to a subscription',
      successDescription: 'Successfully added subscription member.',
    })
    .input(
      type({
        pid: type('string.uuid'),
        'contactId?': type('number.integer').describe(
          'Required if LoyaltySubscriptionId is not provided, must be greater than 0',
        ),
        'loyaltySubscriptionId?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Required if ContactId is not provided, max length 64'),
        memberContactIds: type('number.integer[]')
          .and(type('unknown[] >= 1'))
          .describe('Required, each item must be greater than or equal to 1'),
      }),
    )
    .output(
      type({
        'organizationId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unique identifier of the organization.'),
        'ownerContactId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unique identifier of the subscription owner.'),
        'memberContactIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('List of unique member contact IDs.'),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when the subscription member was created.'),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when the subscription member was last updated.'),
      }),
    ),
  deleteLoyaltyConfigProgramsPidSubscriptionMembers: oc
    .route({
      method: 'DELETE',
      path: '/loyalty/config/programs/{pid}/subscription-members',
      tags: ['Program'],
      summary: 'Delete subscription member',
      description: 'Deletes member from a subscription',
      successStatus: 204,
      successDescription: 'Successfully deleted subscription member.',
    })
    .input(type({ pid: type('string.uuid'), memberContactIds: type('string') })),
  postLoyaltyConfigProgramsPidSubscriptions: oc
    .route({
      method: 'POST',
      path: '/loyalty/config/programs/{pid}/subscriptions',
      tags: ['Program'],
      summary: 'Create subscription',
      description: 'Subscribes to a loyalty program',
      successDescription: 'Successfully created subscription.',
    })
    .input(
      type({
        pid: type('string.uuid'),
        contactId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('Required contact ID; must be greater than 0.'),
        'loyaltySubscriptionId?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Optional subscription ID (max length 64).'),
        'creationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Optional creation date in ISO 8601 format (YYYY-MM-DDThh:mm:ss.ffffff+HH:MM). Must be in the past.',
        ),
        'meta?': type({ '[string]': 'unknown' }).describe(
          'Optional metadata associated with the subscription.',
        ),
      }),
    )
    .output(
      type({
        'organizationId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unique identifier of the organization.'),
        'loyaltyProgramId?': type('string.uuid').describe(
          'Unique identifier of the loyalty program.',
        ),
        'versionId?': type('number.integer').describe('Version number of the subscription.'),
        'contactId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unique identifier of the contact.'),
        'loyaltySubscriptionId?': type('string').describe('Unique identifier of the subscription.'),
        'meta?': type({ '[string]': 'unknown' }).describe(
          'Metadata associated with the subscription.',
        ),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when the subscription was created.'),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when the subscription was last updated.'),
      }),
    ),
  getLoyaltyOfferProgramsPidCodePoolsCpidCodesCount: oc
    .route({
      method: 'GET',
      path: '/loyalty/offer/programs/{pid}/code-pools/{cpid}/codes-count',
      tags: ['Reward'],
      summary: 'Get code count',
      description: 'Get code count',
      successDescription: 'Code count successfully fetched',
    })
    .input(type({ pid: type('string.uuid'), cpid: type('string.uuid') }))
    .output(
      type({
        'count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of codes'),
      }),
    ),
  getLoyaltyOfferProgramsPidOffers: oc
    .route({
      method: 'GET',
      path: '/loyalty/offer/programs/{pid}/offers',
      tags: ['Reward'],
      summary: 'Get Reward Page API',
      description: 'Returns a reward page',
      successDescription: 'Reward list successfully retrieved',
    })
    .input(
      type({
        pid: type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'state?': type('string'),
        'version?': type("'active' | 'draft'"),
      }),
    )
    .output(
      type({
        'items?': type(
          type({
            'createdAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp for when this reward was created'),
            'endDate?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp for when this reward attribution ended'),
            'id?': type('string.uuid').describe('Unique identifier for the reward'),
            'loyaltyProgramId?': type('string.uuid').describe(
              'Loyalty Program to which current reward is associated',
            ),
            'name?': type('string').describe('Name of the reward'),
            'publicImage?': type('string').describe('Public image of the reward'),
            'startDate?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp for when this reward attribution started'),
            'state?': type('string').describe('State of the reward'),
            'updatedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp for when this reward attribution was updated'),
          }),
        )
          .array()
          .describe('Items for the current reward'),
        'totalCount?': type('number.integer').describe(
          'Count of the associated parameter in current reward',
        ),
      }),
    ),
  postLoyaltyOfferProgramsPidOffers: oc
    .route({
      method: 'POST',
      path: '/loyalty/offer/programs/{pid}/offers',
      tags: ['Reward'],
      summary: 'Create a reward',
      description: 'Creates a new reward in the loyalty program.',
      successDescription: 'Reward successfully created',
    })
    .input(
      type({
        pid: type('string.uuid'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Internal name of the reward'),
        'publicDescription?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Public facing description of the reward'),
        'publicImage?': type('string.url').describe('URL of the public image for the reward'),
        'publicName?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Public facing name of the reward'),
      }),
    )
    .output(
      type({
        'id?': type('string.uuid').describe('Unique identifier for the reward'),
        'loyaltyProgramId?': type('string.uuid').describe(
          'Loyalty program to which the reward belongs',
        ),
        'name?': type('string').describe('Name of the reward'),
        'publicDescription?': type('string').describe('Public description of the reward'),
        'publicImage?': type('string').describe('Public image URL of the reward'),
        'publicName?': type('string').describe('Public name of the reward'),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when the reward was created'),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when the reward was last updated'),
      }),
    ),
  postLoyaltyOfferProgramsPidRewardsAttribute: oc
    .route({
      method: 'POST',
      path: '/loyalty/offer/programs/{pid}/rewards/attribute',
      tags: ['Reward'],
      summary: 'Create a voucher',
      description: 'Create a voucher and attribute it to a specific membership.',
      successDescription: 'Voucher successfully created',
    })
    .input(
      type({
        pid: type('string.uuid'),
        'code?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Code generated to attribute reward to a contact'),
        'contactId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('Contact to attribute the reward'),
        'expirationDate?': type('string').describe('Reward expiration date'),
        'loyaltySubscriptionId?': type('string').describe(
          'One of contactId or loyaltySubscriptionId is required',
        ),
        'meta?': type({ '[string]': 'unknown' }).describe(
          'Offer meta information (key/value object)',
        ),
        rewardId: type('string.uuid').describe('Reward id'),
        'value?': type('number >= 0.01 & number <= 99999999.99').describe(
          'Value of the selected reward config',
        ),
        'validFrom?': type('string').describe(
          "Date from which the voucher becomes valid. Accepts RFC 3339 or DD/MM/YYYY HH:MM AM/PM format. Converted to UTC using the organization's timezone.",
        ),
      }),
    )
    .output(
      type({
        'code?': type('string').describe('Generated code'),
        'consumedAt?': type('string').describe('Timestamp for when this reward was consumed'),
        'contactId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the contact that attributed the reward'),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp for when this reward was created'),
        'expirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Expiration date of the reward'),
        'id?': type('string.uuid').describe('Unique identifier'),
        'loyaltyProgramId?': type('string').describe(
          'Loyalty Program Id to which attributed reward belongs',
        ),
        'meta?': type({ '[string]': 'unknown' }).describe('Additional data to define the reward'),
        'rewardId?': type('string').describe('Unique identifier for the reward'),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp for when this reward was updated'),
        'value?': type('number').describe('Value of the selected reward config'),
        'validFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date from which the voucher becomes valid'),
      }),
    ),
  postLoyaltyOfferProgramsPidRewardsRedeem: oc
    .route({
      method: 'POST',
      path: '/loyalty/offer/programs/{pid}/rewards/redeem',
      tags: ['Reward'],
      summary: 'Create redeem voucher request',
      description: 'Creates a request to redeem a voucher.',
      successDescription: 'Redeem request successfully created',
    })
    .input(
      type({
        pid: type('string.uuid'),
        'attributedRewardId?': type('string.uuid').describe(
          'Unique identifier for the attributed reward',
        ),
        'code?': type('string').describe('Redemption code for the reward'),
        'contactId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('Unique identifier for the contact'),
        'loyaltySubscriptionId?': type('string').describe(
          'Identifier for the loyalty subscription',
        ),
        'meta?': type({ '[string]': 'unknown' }).describe(
          'Additional metadata associated with the redeem request',
        ),
        'order?': type({
          'amount?': type('number').describe('Total amount of the order'),
          'billing?': type({
            'address?': type('string').describe('Address of the user'),
            'city?': type('string').describe('City of the user'),
            'countryCode?': type('string').describe('Country code of the user'),
            'paymentMethod?': type('string').describe('Payment method opted by the user'),
            'phone?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Phone number of the user'),
            'postCode?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe("Postal Code of user's location"),
            'region?': type('string').describe('Region where user resides'),
          }).describe('Billing information for the order'),
          'contact_id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Unique identifier for the contact'),
          'coupons?': type('string[]').describe('List of coupon codes applied to the order'),
          'createdAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the order was created'),
          'email?': type('string.email').describe('Email address associated with the order'),
          'id?': type('string').describe('Unique identifier for the order'),
          'identifiers?': type({
            'ext_id?': type('string').describe('External identifier for the order'),
            'loyalty_subscription_id?': type('string').describe(
              'Identifier for the loyalty subscription',
            ),
          }).describe('Additional identifiers for the order'),
          'products?': type(
            type({
              'category?': type('string[]').describe('List of categories the product belongs to'),
              'price?': type('number').describe('Price of the product'),
              'productId?': type('string').describe('Unique identifier for the product'),
              'quantity?': type('number').describe('Quantity of the product'),
              'variantId?': type('string').describe('Identifier for the product variant'),
            }),
          )
            .array()
            .describe('List of products in the order'),
          'status?': type('string').describe('Current status of the order'),
          'storeId?': type('string').describe(
            'Identifier for the store where the order was placed',
          ),
          'updatedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the order was last updated'),
        }).describe('Order details for the redemption'),
        'rewardId?': type('string.uuid').describe('Unique identifier for the reward'),
        'ttl?': type('number.integer >= 1').describe(
          'Time to live in seconds for the redemption request',
        ),
        'autoComplete?': type('boolean').describe(
          'Whether the redemption should be automatically completed',
        ),
      }),
    )
    .output(RedeemSchema),
  postLoyaltyOfferProgramsPidRewardsRedeemTidComplete: oc
    .route({
      method: 'POST',
      path: '/loyalty/offer/programs/{pid}/rewards/redeem/{tid}/complete',
      tags: ['Reward'],
      summary: 'Complete redeem voucher request',
      description: 'Completes voucher redeem request.',
      successDescription: 'Voucher Redeem completed',
    })
    .input(type({ pid: type('string.uuid'), tid: type('string') }))
    .output(RedeemSchema),
  deleteLoyaltyOfferProgramsPidRewardsRevoke: oc
    .route({
      method: 'DELETE',
      path: '/loyalty/offer/programs/{pid}/rewards/revoke',
      tags: ['Reward'],
      summary: 'Revoke vouchers',
      description: 'Revoke attributed vouchers.',
      successStatus: 204,
      successDescription: 'Successful revocation of voucher',
    })
    .input(type({ pid: type('string.uuid'), 'attributedRewardIds?': type('string') })),
  postLoyaltyOfferProgramsPidRewardsValidate: oc
    .route({
      method: 'POST',
      path: '/loyalty/offer/programs/{pid}/rewards/validate',
      tags: ['Reward'],
      summary: 'Validate a reward',
      description: 'Validates a reward.',
      successDescription: 'Reward successfully validated',
    })
    .input(
      type({
        pid: type('string.uuid'),
        'attributedRewardId?': type('string.uuid').describe(
          'Unique identifier for the attributed reward',
        ),
        'code?': type('string').describe('Validation code for the reward'),
        'contactId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('Unique identifier for the contact'),
        'loyaltySubscriptionId?': type('string').describe(
          'Identifier for the loyalty subscription',
        ),
        'pointOfSellId?': type('string').describe('Identifier for the point of sale'),
        'rewardId?': type('string.uuid').describe('Unique identifier for the reward'),
      }),
    )
    .output(
      type({
        'authorize?': type('boolean').describe('Boolean value to authorize a reward or not'),
      }),
    ),
  getLoyaltyOfferProgramsPidRewardsRid: oc
    .route({
      method: 'GET',
      path: '/loyalty/offer/programs/{pid}/rewards/{rid}',
      tags: ['Reward'],
      summary: 'Get reward information',
      description: 'Returns reward information.',
      successDescription: 'Successful retrieval of reward data',
    })
    .input(
      type({
        pid: type('string.uuid'),
        rid: type('string.uuid'),
        'version?': type("'active' | 'draft'"),
      }),
    )
    .output(
      type({
        'attributionPerConsumer?': type('number.integer').describe(
          'Maximum number of times a consumer can be attributed this reward',
        ),
        'balanceDefinitionId?': type('string.uuid').describe(
          'Unique identifier for the balance definition',
        ),
        'code?': type('string').describe('Unique code for the reward'),
        'codeCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Total number of codes generated'),
        'codeGeneratorId?': type('string.uuid').describe(
          'Unique identifier for the code generator',
        ),
        'codePoolId?': type('string.uuid').describe('Unique identifier for the code pool'),
        'config?': type('string').describe('Configuration settings for the reward'),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when the reward was created'),
        'disabledAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Disabled date of the reward'),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('End date of the reward validity'),
        'expirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Expiration date of the reward'),
        'expirationModifier?': type("'startOfPeriod' | 'endOfPeriod' | 'noModification'").describe(
          'Select startOfPeriod to configure rewards expiry on start of day/week/month/year. Select endOfPeriod to configure reward expiry on end of day/week/month/year, else select noModification',
        ),
        'expirationUnit?': type('string').describe(
          "Unit of time for the rewards's availability (e.g., day/week/month/year).",
        ),
        'expirationValue?': type('number.integer').describe(
          'Number of days/weeks/month/year for reward expiry',
        ),
        'generator?': type({
          'createdAt?': type('string').describe('Timestamp when the reward was created'),
          'description?': type('string').describe('Public facing description of the reward'),
          'id?': type('string.uuid').describe('Unique identifier for the reward'),
          'name?': type('string').describe('Name of the reward'),
          'pattern?': type('string').describe('Generated pattern'),
          'updatedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the reward was created'),
        }).describe('object'),
        'id?': type('string.uuid').describe('Unique identifier for the reward'),
        'limits?': type(
          type({
            'createdAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp when the reward limit was created'),
            'durationUnit?': type('string').describe(
              "Unit of time for the reward limit's availability (e.g., day/week/month/year).",
            ),
            'durationValue?': type('number.integer').describe(
              'Number of days/weeks/month/year for reward limit',
            ),
            'limitValue?': type('number.integer').describe('Value of the limit'),
            'rewardLimitId?': type('string').describe('Unique identifier for the reward limit'),
            'slidingSchedule?': type('boolean').describe(
              'Select true to calculate all redeems/attributions from the previous value of selected durationUnit to the current time',
            ),
            'type?': type('string').describe('Type of reward'),
            'updatedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp when the reward limit was created'),
          }),
        )
          .array()
          .describe('Attribution / Redeem Limits for the reward'),
        'loyaltyProgramId?': type('string.uuid').describe(
          'Id of the loyalty program to which the current reward belongs to',
        ),
        'meta?': type({ '[string]': 'unknown' }).describe('Additional data for reward definition'),
        'name?': type('string').describe('Name of the reward'),
        'products?': type(
          type({
            'createdAt?': type('string').describe('Timestamp when the product was created'),
            'imageRef?': type('string').describe('URL of the product image'),
            'productId?': type('string').describe('Unique identifier for the product'),
            'value?': type('string').describe('string'),
          }),
        )
          .array()
          .describe('Selected products for reward definition'),
        'publicDescription?': type('string').describe('Public description for the reward'),
        'publicImage?': type('string').describe('Public Image for the reward'),
        'publicName?': type('string').describe('Public name for the reward'),
        'redeemPerConsumer?': type('number.integer').describe(
          'Defines the redeem limit for the consumer',
        ),
        'redeemRules?': type('string[]').describe('Rules defined to redeem a reward'),
        'rewardConfigs?': type({
          'attribution?': type('string').describe('Attribution config of the reward'),
          'code?': type('string').describe('Code config of the reward'),
          'value?': type('string').describe('Value config of the reward'),
        }).describe('object'),
        'rule?': type({
          'condition?': RuleConditionResponseSchema.describe('Selected rule condition'),
          'createdAt?': type('string').describe('Timestamp when the rule was created'),
          'description?': type('string').describe('Description of the rule'),
          'event?': type({
            'name?': type('string').describe('Name of the event'),
            'source?': type('string').describe('Source of the event'),
          }).describe('Selected event in the rule'),
          'isInternal?': type('boolean').describe(
            "Metric to identify if it's an internal rule or not",
          ),
          'loyaltyProgramId?': type('string').describe(
            'Loyalty Program id to which current rule is associated',
          ),
          'loyaltyVersionId?': type('number.integer').describe(
            'Loyalty Version id to which current rule is associated',
          ),
          'meta?': type('unknown').describe('Additional data to define the rule'),
          'name?': type('string').describe('Rule name'),
          'results?': type(
            type({
              'action?': type('string').describe('Action for the defined rule'),
              'parameters?': type(
                type({
                  'name?': type('string').describe('Name of the rule'),
                  'value?': ValueResponseSchema.describe(
                    'Selected value of the parameter to define the rule',
                  ),
                }),
              )
                .array()
                .describe('Parameters to define the reward'),
              'service?': type('string').describe('Selected service to define the reward'),
            }),
          )
            .array()
            .describe('Results of the rule definition'),
          'ruleId?': type('string').describe('Unique identifier for the rule'),
          'ruleType?': type('string').describe('Type of the rule'),
          'updatedAt?': type('string').describe('Timestamp when the rule was updated'),
        }).describe('Rule to define the reward'),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Start date of attribution of the reward'),
        'subtractBalanceDefinitionId?': type('string').describe(
          'Id of the selected balance while redeeming / attributing a reward',
        ),
        'subtractBalanceStrategy?': type('string').describe(
          'Strategy of the Balance while redeeming / attributing a reward',
        ),
        'subtractBalanceValue?': type('number.integer').describe(
          'Amount of balance to be selected while redeeming / attributing a reward',
        ),
        'subtractTotalBalance?': type('boolean').describe(
          'Value to indicate to subtract full balance or not',
        ),
        'totalAttribution?': type('number.integer').describe(
          'Defines the limit to which a consumer can attribute a reward',
        ),
        'totalRedeem?': type('number.integer').describe(
          'Defines the limit to which a consumer can redeem a reward',
        ),
        'triggerId?': type('string').describe('Id of the Rule to be updated for that reward'),
        'unit?': type('string').describe('Selected unit of the balance'),
        'updatedAt?': type('string').describe('Timestamp for when this reward was last updated.'),
        'value?': type('number').describe(
          'Value of metric in selected config for reward definition',
        ),
        'valueType?': type('string').describe('Type of config selected for reward definition'),
      }),
    ),
  getLoyaltyOfferProgramsPidVouchers: oc
    .route({
      method: 'GET',
      path: '/loyalty/offer/programs/{pid}/vouchers',
      tags: ['Reward'],
      summary: 'Get voucher for a contact',
      description: 'Get voucher for a contact',
      successDescription: 'Voucher list successfully retrieved',
    })
    .input(
      type({
        pid: type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type("'asc' | 'desc'"),
        'sortField?': type("'updatedAt' | 'createdAt'"),
        contactId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'metadata_key_value?': type('string'),
        'rewardId?': type('string'),
      }),
    )
    .output(
      type({
        'contactId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Contact id associated with the current reward'),
        'contactRewards?': type(
          type({
            'code?': type('string').describe('Generated code'),
            'consumedAt?': type('string').describe('Timestamp when the reward limit was consumed'),
            'createdAt?': type('string').describe('Timestamp when the reward limit was created'),
            'expirationDate?': type('string').describe('Reward expiration date'),
            'id?': type('string').describe('Unique identifier for the contact'),
            'meta?': type({ '[string]': 'unknown' }).describe('Additional data for the reward'),
            'rewardId?': type('string').describe('Unique identifier for the reward'),
            'unit?': type('string').describe(
              'Unit of the balance selected in the reward definition',
            ),
            'updatedAt?': type('string').describe('Timestamp when the reward limit was updated'),
            'value?': type('number').describe('Value of the selected reward config'),
            'validFrom?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date from which the voucher becomes valid'),
          }),
        )
          .array()
          .describe('List of all the rewards for current contact'),
        'count?': type('number.integer').describe(
          'Count of the rewards associated with the current contact',
        ),
        'loyaltyProgramId?': type('string').describe('Loyalty Program Id for the contact'),
        'loyaltySubscriptionId?': type('string').describe(
          'Loyalty Subscription Id for the contact',
        ),
      }),
    ),
  postLoyaltyTierProgramsPidContactsCidTiersTid: oc
    .route({
      method: 'POST',
      path: '/loyalty/tier/programs/{pid}/contacts/{cid}/tiers/{tid}',
      tags: ['Tier'],
      summary: 'Assign a tier',
      description: 'Manually assigns a tier to a specific membership.',
      successDescription: 'Tier successfully assigned to membership',
    })
    .input(type({ pid: type('string.uuid'), cid: type('string.uuid'), tid: type('string.uuid') }))
    .output(
      type({
        'contactId?': type('number.integer').describe('Contact to which the tier is assigned'),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'groupId?': type('string.uuid').describe('Group Id to which the tier is associated'),
        'id?': type('string.uuid').describe('Unique identifier for the assigned tier'),
        'loyaltyProgramId?': type('string.uuid').describe('Associated loyalty program Id'),
        'meta?': type({ '[string]': 'unknown' }).describe('object'),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
  getLoyaltyTierProgramsPidTierGroups: oc
    .route({
      method: 'GET',
      path: '/loyalty/tier/programs/{pid}/tier-groups',
      tags: ['Tier'],
      summary: 'List tier groups',
      description: 'Returns the list of tier groups defined within the loyalty program.',
      successDescription: 'Tier group list successfully retrieved',
    })
    .input(type({ pid: type('string.uuid'), 'version?': type("'active' | 'draft'") }))
    .output(type({ 'items?': type(TierGroupSchema).array() })),
  postLoyaltyTierProgramsPidTierGroups: oc
    .route({
      method: 'POST',
      path: '/loyalty/tier/programs/{pid}/tier-groups',
      tags: ['Tier'],
      summary: 'Create a tier group',
      description:
        'Creates a new tier group in a loyalty program. *(The changes will take effect with the next publication of the loyalty program)*',
      successDescription: 'Tier group successfully created',
    })
    .input(
      type({
        pid: type('string.uuid'),
        'downgradeStrategy?': type(
          "'real_time' | 'membership_anniversary' | 'tier_anniversary'",
        ).describe(
          'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
        ),
        name: type('string').describe('Name of the tier group'),
        'meta?': type({
          'isInternal?': type('boolean').describe('Indicates whether the tier group is internal.'),
          '+': 'delete',
        }).describe('Additional metadata for the tier group.'),
        'tierOrder?': type('string[]').describe(
          'Order of the tiers in the group in ascending order',
        ),
        'upgradeStrategy?': type(
          "'real_time' | 'membership_anniversary' | 'tier_anniversary'",
        ).describe(
          'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
        ),
        'upgradeSchedule?': type({
          'durationValue?': type('number.integer').describe('Duration value for the schedule.'),
          'durationUnit?': type("'day' | 'week' | 'month' | 'year'").describe(
            'Duration unit for the schedule.',
          ),
          'durationModifier?': type("'start_of_period' | 'end_of_period'").describe(
            'Modifier for the duration.',
          ),
          'scheduledDate?': type('string').describe('Scheduled date in DD/MM format.'),
        }).describe(
          'Schedule configuration for tier upgrades. Required when upgradeStrategy is set to a schedule-based strategy.',
        ),
        'downgradeSchedule?': type({
          'durationValue?': type('number.integer').describe('Duration value for the schedule.'),
          'durationUnit?': type("'day' | 'week' | 'month' | 'year'").describe(
            'Duration unit for the schedule.',
          ),
          'durationModifier?': type("'start_of_period' | 'end_of_period'").describe(
            'Modifier for the duration.',
          ),
          'scheduledDate?': type('string').describe('Scheduled date in DD/MM format.'),
        }).describe(
          'Schedule configuration for tier downgrades. Required when downgradeStrategy is set to a schedule-based strategy.',
        ),
      }),
    )
    .output(TierGroupSchema),
  getLoyaltyTierProgramsPidTierGroupsGid: oc
    .route({
      method: 'GET',
      path: '/loyalty/tier/programs/{pid}/tier-groups/{gid}',
      tags: ['Tier'],
      summary: 'Get tier group',
      description: 'Returns tier group information.',
      successDescription: 'Tier group information successfully retrieved',
    })
    .input(
      type({
        pid: type('string.uuid'),
        gid: type('string.uuid'),
        'version?': type("'active' | 'draft'"),
      }),
    )
    .output(TierGroupSchema),
  putLoyaltyTierProgramsPidTierGroupsGid: oc
    .route({
      method: 'PUT',
      path: '/loyalty/tier/programs/{pid}/tier-groups/{gid}',
      tags: ['Tier'],
      summary: 'Update tier group',
      description:
        'Updates a tier group from a loyalty program. *(The changes will take effect with the next publication of the loyalty program)*',
      successDescription: 'Tier group successfully updated',
    })
    .input(
      type({
        pid: type('string.uuid'),
        gid: type('string.uuid'),
        downgradeStrategy: type(
          "'real_time' | 'membership_anniversary' | 'tier_anniversary'",
        ).describe(
          'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
        ),
        name: type('string').describe('Name of the tier group'),
        'meta?': type({
          'isInternal?': type('boolean').describe('Indicates whether the tier group is internal.'),
          '+': 'delete',
        }).describe('Additional metadata for the tier group.'),
        tierOrder: type('string.uuid[]').describe(
          'Order of the tiers in the group in ascending order',
        ),
        upgradeStrategy: type(
          "'real_time' | 'membership_anniversary' | 'tier_anniversary'",
        ).describe(
          'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
        ),
      }),
    )
    .output(TierGroupSchema),
  deleteLoyaltyTierProgramsPidTierGroupsGid: oc
    .route({
      method: 'DELETE',
      path: '/loyalty/tier/programs/{pid}/tier-groups/{gid}',
      tags: ['Tier'],
      summary: 'Delete tier group',
      description:
        'Deletes a tier group from a loyalty program. *(The changes will take effect with the next publication of the loyalty program)*',
      successStatus: 204,
      successDescription: 'Tier group successfully deleted',
    })
    .input(type({ pid: type('string.uuid'), gid: type('string.uuid') }))
    .output(type('string')),
  postLoyaltyTierProgramsPidTierGroupsGidTiers: oc
    .route({
      method: 'POST',
      path: '/loyalty/tier/programs/{pid}/tier-groups/{gid}/tiers',
      tags: ['Tier'],
      summary: 'Create a tier',
      description:
        'Creates a new tier in a loyalty program tier group. *(The changes will take effect with the next publication of the loyalty program)*',
      successDescription: 'Tier successfully created',
    })
    .input(
      type({
        pid: type('string.uuid'),
        gid: type('string.uuid'),
        accessConditions: type(
          type({
            'balanceDefinitionId?': type('string.uuid').describe(
              'Balance definition identifier for accessing the tier',
            ),
            'minimumValue?': type('number.integer').describe(
              'Minimum value required to access the tier',
            ),
          }),
        ).array(),
        'imageRef?': type('string').describe('Image of the tier'),
        name: type('string').describe('Name of the tier to be created'),
        'tierRewards?': type(
          type({ 'rewardId?': type('string.uuid').describe('Reward unique identifier') }),
        ).array(),
      }),
    )
    .output(TierSchema),
  getLoyaltyTierProgramsPidTiers: oc
    .route({
      method: 'GET',
      path: '/loyalty/tier/programs/{pid}/tiers',
      tags: ['Tier'],
      summary: 'List tiers',
      description: 'Returns the list of tiers defined within the loyalty program.',
      successDescription: 'Tier list successfully retrieved',
    })
    .input(type({ pid: type('string.uuid'), 'version?': type("'active' | 'draft'") }))
    .output(type({ 'items?': type(TierSchema).array() })),
  putLoyaltyTierProgramsPidTiersTid: oc
    .route({
      method: 'PUT',
      path: '/loyalty/tier/programs/{pid}/tiers/{tid}',
      tags: ['Tier'],
      summary: 'Update tier',
      description:
        'Modifies an existing tier for the specified tier group *(The changes will take effect with the next publication of the loyalty program)*',
      successDescription: 'Tier successfully updated',
    })
    .input(
      type({
        pid: type('string.uuid'),
        tid: type('string.uuid'),
        accessConditions: type(
          type({
            'balanceDefinitionId?': type('string.uuid').describe(
              'Balance definition identifier for accessing the tier',
            ),
            'minimumValue?': type('number.integer').describe(
              'Minimum value required to access the tier',
            ),
          }),
        ).array(),
        'imageRef?': type('string').describe('Image of the tier'),
        name: type('string').describe('Name of the tier to be created'),
        tierRewards: type(
          type({ 'rewardId?': type('string.uuid').describe('Reward unique identifier') }),
        ).array(),
      }),
    )
    .output(TierSchema),
  deleteLoyaltyTierProgramsPidTiersTid: oc
    .route({
      method: 'DELETE',
      path: '/loyalty/tier/programs/{pid}/tiers/{tid}',
      tags: ['Tier'],
      summary: 'Delete tier',
      description:
        'Deletes a tier from a loyalty program tier group. *(The changes will take effect with the next publication of the loyalty program)*',
      successStatus: 204,
      successDescription: 'Tier successfully deleted',
    })
    .input(type({ pid: type('string.uuid'), tid: type('string.uuid') }))
    .output(type('string')),
  getWalletPassesPassIdInstallUrlContactId: oc
    .route({
      method: 'GET',
      path: '/wallet/passes/{passId}/installUrl/{contactId}',
      tags: ['Wallet'],
      summary: 'Get a pass installation URL for a contact',
      description:
        "Generate a wallet installation URL for a specific contact. The returned URL points to the pass installation page and encodes the pass, contact and organization identifiers as an encrypted token, so it can be shared with the contact (email, SMS, QR code, ...) to add the pass to their Apple Wallet or Google Wallet.\n\nBy default, the `{contactId}` path segment is the numeric Brevo contact ID. To generate an installation URL from a contact's `EXT_ID` attribute (typically an identifier from your own CRM or database) instead, set the `byExtId` query parameter to `true` — the `{contactId}` path segment is then interpreted as the URL-encoded value of the contact's `EXT_ID` attribute. `EXT_ID` is expected to be unique per account; if more than one contact in the account carries the same `EXT_ID`, the request is rejected with `409`.",
      successDescription: 'Installation URL generated successfully.',
    })
    .input(
      type({
        passId: type('string.uuid'),
        contactId: type('string'),
        'byExtId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(WalletPassInstallUrlSchema),
  postWalletPassesInstallationIdRedeem: oc
    .route({
      method: 'POST',
      path: '/wallet/passes/{installationId}/redeem',
      tags: ['Wallet'],
      summary: 'Redeem a wallet pass',
      description:
        'Record that a wallet pass installation was scanned or redeemed. This issues a `wallet_pass_scanned` event that can trigger automations and update contact segments (for example to track store visits, event attendance or loyalty check-ins). The request body is optional; any details supplied (location, amount spent, event tag, custom data) are carried on the event.',
      successDescription: 'Redemption recorded successfully.',
    })
    .input(
      type({
        installationId: type('string.uuid'),
        'amountSpent?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'Amount spent during the visit or transaction. Useful for point-of-sale integrations and purchase tracking.',
          ),
        'customData?': type({ '[string]': 'unknown' }).describe(
          "Arbitrary key/value pairs merged into the scan event's properties, for use in automations and segmentation (e.g. register id, cashier, department). Reserved keys take precedence over the same keys supplied here: `passId` is always set by the endpoint, and `location`, `amountSpent` and `eventTag` are replaced by the matching top-level fields when those are sent.",
        ),
        'eventTag?': type('string').describe(
          'Free-form tag identifying the event or context of the scan (e.g. an event name a contact attended). Useful to segment or route automations.',
        ),
        'location?': type('string').describe(
          'Location where the scan occurred. Can be a store name, address, or any identifier relevant to your use case.',
        ),
      }),
    )
    .output(WalletPassRedeemResponseSchema),
  getAutomationCatalog: oc
    .route({
      method: 'GET',
      path: '/automation/catalog',
      tags: ['Automation'],
      summary: 'List automation trigger and step types',
      description:
        'Returns the trigger types and step types your account can use in an automation workflow, each with a short description.\n\nOnly the types listed are accepted by `POST /automation/workflows`: a type that is missing is not available for your account (plan or setup). The API supports these triggers: `added_to_lists`, `removed_from_lists`, `order_created`, `cart_updated`, `custom_event`, `contact_match_one_segment`, `anniversary`, `page_visited` and `manual_trigger`; and these steps: `send_email`, `time_delay`, `add_to_list`, `remove_from_list`, `update_contact_attribute`, `call_webhook`, `send_sms`, `delete_contact`, `blocklist_contact`, `start_another_workflow`, `go_to_step` and `percentage_split`. Steps run one after the other; a `percentage_split` divides contacts between paths and a `go_to_step` jumps back to an earlier step. Conditions and other splits (if/else, wait until an event) can only be set in the Brevo automation editor.\n\nA step can list `unavailable_fields`: fields not enabled for your account, refused when sent (for example `auth` and `headers` of `call_webhook` when webhook authentication is not enabled). `order_created` and `cart_updated` need eCommerce enabled for the account: until it is, they are returned in `unavailable_triggers` with a `message` saying what to set up in Brevo.\n\nUse `category` to list one category only, for example `contacts`, `ecommerce` or `messaging`. Each returned type also has its `category`.\n',
      successDescription: 'Types available to this account',
    })
    .input(
      type({
        'category?': type.enumerated(
          'contacts',
          'messaging',
          'forms',
          'ecommerce',
          'email',
          'whatsapp',
          'webhooks',
          'automations',
          'conversations',
          'wallet',
          'deals',
          'meetings',
          'quote',
          'loyalty',
          'phone',
          'website',
          'payment',
          'push',
          'product',
          'custom',
          'conditions',
          'crm',
        ),
      }),
    )
    .output(
      type({
        'triggers?': type(
          type({
            'type?': type('string').describe('The trigger type, as used in `triggers[].type`'),
            'category?': type('string').describe(
              'Category of the type, as accepted by the `category` parameter',
            ),
            'description?': 'string',
            'event_names?': type('string[]').describe(
              'custom_event only. The custom events the account already receives; `event_name` must be one of them.',
            ),
            'readiness?': type('string').describe(
              'no_event_yet for order_created or cart_updated when eCommerce is active but the account has not received such an event yet; the automation starts with the first one. Absent otherwise.',
            ),
          }),
        )
          .array()
          .describe('Trigger types this account can use'),
        'unavailable_triggers?': type(
          type({
            'type?': type('string').describe('The trigger type'),
            'category?': type('string').describe(
              'Category of the type, as accepted by the `category` parameter',
            ),
            'requires?': type('string').describe(
              'What is missing, for example ecommerce_activation',
            ),
            'message?': type('string').describe(
              'What must be set up in Brevo before the trigger can be used.',
            ),
          }),
        )
          .array()
          .describe(
            'Triggers this account cannot use yet, with what they need. Always present (empty when none).',
          ),
        'steps?': type(
          type({
            'type?': type('string').describe('The step type, as used in `steps[].type`'),
            'category?': type('string').describe(
              'Category of the type, as accepted by the `category` parameter',
            ),
            'description?': 'string',
            'unavailable_fields?': type('string[]').describe(
              'Fields of this step that are not enabled for this account and are refused with `not_available`, for example ["auth", "headers"] on call_webhook when webhook authentication is not enabled. Absent when every field is available.',
            ),
          }),
        )
          .array()
          .describe('Step types this account can use'),
      }).describe(
        'The trigger types and step types this account can use, each with its name and a short description.',
      ),
    ),
  getAutomationCatalogTypeSchema: oc
    .route({
      method: 'GET',
      path: '/automation/catalog/{type}/schema',
      tags: ['Automation'],
      summary: 'Get the fields of a trigger or step type',
      description:
        'Returns the JSON Schema of one trigger type or step type listed by `GET /automation/catalog`: its fields, which ones are required and their allowed values.\n\nFor a trigger, the fields go next to `type` in the trigger object. For a step, they go in an object named after the step type, for example `{"id": "mail", "type": "send_email", "send_email": {"template_id": 12}, "next": null}`.\n\nA field with `x-lookup` takes an ID from another resource. The value names that lookup: `lists_get_lists` is `GET /contacts/lists`, `segments_get_segments` is `GET /contacts/segments`, `attributes_get_attributes` is `GET /contacts/attributes`, `templates_get_smtp_templates` is `GET /smtp/templates`, `transac_templates_get_sms_templates` is `GET /transactionalSMS/templates`, `senders_get_senders` is `GET /senders` and `automation_list_workflows` is `GET /automation/workflows`.\n',
      successDescription: 'Schema of the type',
    })
    .input(type({ type: type('string').and(/^[a-z][a-z0-9_]{0,63}$/) }))
    .output(
      type({
        'title?': type('string').describe('The type name'),
        'description?': type('string').describe('What the trigger or step does'),
        'x-kind?': type("'trigger' | 'step'").describe('trigger or step'),
        'type?': type('string').describe('Always object'),
        'properties?': type('unknown').describe(
          'The fields of the trigger or step object, as JSON Schema',
        ),
        'required?': type('string[]').describe('Fields that must be sent'),
        'additionalProperties?': type('boolean').describe(
          'Always false. Unknown fields are refused.',
        ),
      }).describe(
        'JSON Schema of one trigger object (for `triggers[]`) or one step object (for `steps[]`), with `title` (the type), `description`, `x-kind` (`trigger` or `step`), `properties`, `required` and `additionalProperties: false`. A field with `x-lookup` takes an ID from another resource; the value names that lookup (see the operation description).\n',
      ),
    ),
  getAutomationWorkflows: oc
    .route({
      method: 'GET',
      path: '/automation/workflows',
      tags: ['Automation'],
      summary: 'List automation workflows',
      description:
        "Returns the account's automation workflows with their ID, name and status, newest first. Filter by part of the name with `name` and by status with `status`. At most `limit` workflows are returned (50 by default); when `total_workflows_count` is larger, page with `offset`.\n",
      successDescription: 'The matching automations',
    })
    .input(
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'status?': type("'active' | 'pause' | 'inactive'"),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'triggerTypes?': type('string'),
      }),
    )
    .output(
      type({
        'total_workflows_count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of automations that match the filters, whatever `limit` and `offset`'),
        'workflows?': type(
          type({
            'id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'ID of the automation, for `GET /automation/workflows/{workflowId}` and `PUT /automation/workflows/{workflowId}`',
              ),
            'name?': type('string').describe('Name of the automation, as shown in Brevo'),
            'status?': type('string').describe(
              'active, pause, or inactive (a draft or a stopped automation)',
            ),
          }),
        )
          .array()
          .describe('The matching automations, newest first'),
      }),
    ),
  postAutomationWorkflows: oc
    .route({
      method: 'POST',
      path: '/automation/workflows',
      tags: ['Automation'],
      summary: 'Create an automation workflow',
      description:
        "Creates a whole automation workflow (triggers and steps) as a draft, in one call. The workflow is never activated by this call: activate it with `PUT /automation/workflows/{workflowId}/status`.\n\nGet the available types from `GET /automation/catalog` and the fields of each type from `GET /automation/catalog/{type}/schema`. IDs of lists, segments, attributes, templates and senders come from `GET /contacts/lists`, `GET /contacts/segments`, `GET /contacts/attributes`, `GET /smtp/templates` and `GET /senders`. To check a body without creating anything, send it to `POST /automation/workflows/validate`.\n\nWhen the body is not valid, nothing is created and the 400 lists every problem with its JSON path. Each `send_email` template is copied for the workflow. The response has the new workflow's ID, the same `warnings` as validation (for example `list_name_replaced`, `reentry_recommended` or `event_data_unavailable`), and its `definition` as `GET /automation/workflows/{workflowId}` returns it.\n",
      successStatus: 201,
      successDescription: 'Draft created',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Name of the automation, as shown in Brevo. 1 to 255 characters.'),
        'description?': type('string').describe('Optional internal description of the automation'),
        'reentry?': type({
          'allowed?': type('boolean').describe(
            'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
          ),
          'delay?': type('string').describe(
            'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
          ),
        }).describe(
          'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
        ),
        triggers: type(
          type(
            type({
              type: type(
                "'added_to_lists' | 'order_created' | 'cart_updated' | 'custom_event' | 'contact_match_one_segment' | 'anniversary' | 'page_visited' | 'removed_from_lists' | 'manual_trigger'",
              ).describe('Trigger type, as listed by `GET /automation/catalog`'),
              'lists?': type(
                type({
                  id: type('number.integer >= 1').describe('List ID'),
                  name: type('string').describe(
                    "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                  ),
                }),
              )
                .array()
                .describe(
                  'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
                ),
              'event_name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe(
                  'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
                ),
              'segment?': type({
                id: type('number.integer >= 1').describe('Segment ID'),
                name: type('string').describe('Segment name'),
              }).describe(
                'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
              ),
              'schedule?': type('unknown').describe(
                'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
              ),
              'attribute?': type('string').describe(
                "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
              ),
              'when?': type("'same_day' | 'before_the_date' | 'after_the_date'").describe(
                'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
              ),
              'offset?': type({
                duration: type('number.integer >= 1').describe(
                  'How many units before or after the date',
                ),
                unit: type("'day' | 'week' | 'month'").describe('Unit of duration'),
              }).describe(
                'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
              ),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 3'))
          .describe(
            'What starts the automation: 1 to 3 trigger objects, each type at most once. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
          ),
        steps: type(
          type(
            type({
              id: type('string')
                .and(/^[A-Za-z0-9_-]{1,32}$/)
                .describe(
                  'Your label for this step, unique in the request. 1 to 32 letters, digits, _ or -. Not stored; Brevo assigns the real step IDs.',
                ),
              type: type(
                "'send_email' | 'time_delay' | 'add_to_list' | 'remove_from_list' | 'update_contact_attribute' | 'call_webhook' | 'send_sms' | 'delete_contact' | 'blocklist_contact' | 'start_another_workflow' | 'go_to_step' | 'percentage_split'",
              ).describe('Step type, as listed by `GET /automation/catalog`'),
              next: type('string | null').describe(
                'The id of the step that runs after this one, or null for the last step. Always send it.',
              ),
              'send_email?': type('unknown').describe(
                'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
              ),
              'time_delay?': type('unknown').describe(
                'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
              ),
              'add_to_list?': type('unknown').describe(
                'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
              ),
              'remove_from_list?': type('unknown').describe(
                'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
              ),
              'update_contact_attribute?': type('unknown').describe(
                'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
              ),
              'call_webhook?': type('unknown').describe(
                'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
              ),
              'send_sms?': type('unknown').describe(
                'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
              ),
              'delete_contact?': type('unknown').describe(
                'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
              ),
              'blocklist_contact?': type('unknown').describe(
                'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
              ),
              'start_another_workflow?': type('unknown').describe(
                'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
              ),
              'go_to_step?': type('unknown').describe(
                'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
              ),
              'percentage_split?': type('unknown').describe(
                'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
              ),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'What the automation does, 1 to 50 step objects, one after the other, divided into paths by a percentage_split: `{"id": "<your label>", "type": "<step type>", "<step type>": {<fields>}, "next": "<label of the next step>" or null}`. `id` is your own label (letters, digits, _ or -, unique), `next` is required: another step\'s id, or null for the last step of a path. A step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
          ),
      }),
    )
    .output(
      type({
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the new automation. The draft is listed in Brevo under Automations.'),
        'status?': type('string').describe(
          'Status of the new automation. Always a draft (inactive) until it is activated.',
        ),
        'warnings?': type(
          type({
            'path?': type('string').describe(
              'Where the problem is, for example steps[1].send_email.template_id or triggers[0]',
            ),
            'code?': type('string').describe(
              'template_inactive, template_no_sender, reentry_recommended, event_data_unavailable, list_name_replaced, segment_name_replaced, unicode_needed or us_compliance_off',
            ),
            'message?': type('string').describe('What the warning means and how to resolve it'),
            'template_id?': type('number.integer').describe(
              'The template concerned (template warnings only)',
            ),
          }),
        )
          .array()
          .describe(
            "Problems that do not block the draft but should be resolved before activating it, the same as validate returns, for example an email template that is inactive or has no sender, a recurring trigger without re-entry, or a list name replaced by the account's.",
          ),
        'definition?': AutomationWorkflowDefinitionSchema.describe(
          'The new workflow, as `GET /automation/workflows/{workflowId}` returns it, with `editor_url`',
        ),
      }),
    ),
  postAutomationWorkflowsValidate: oc
    .route({
      method: 'POST',
      path: '/automation/workflows/validate',
      tags: ['Automation'],
      summary: 'Validate an automation workflow',
      description:
        'Checks a whole automation workflow, the same body as `POST /automation/workflows`, against your account, without creating or changing anything. A 200 does not mean the workflow is valid: read `valid`. Unknown fields and values of the wrong JSON type are reported there too, as `unknown_field` and `invalid_value` errors.\n\nThe response lists every problem with its JSON path and a `code`: a wrong or missing field, an unknown template, list, segment, attribute or custom event (`template_not_found`, `list_not_found`, `segment_not_found`, `attribute_not_found`, `event_not_found`), a type your plan does not include (`restricted_by_plan`), a field not enabled for your account (`not_available`), steps that do not form valid paths (`invalid_graph`), or a `start_another_workflow` target that does not exist (`workflow_not_found`, `workflow_step_not_found`). It also lists warnings that do not block, each with a `message`, for example `reentry_recommended` (a recurring trigger without `reentry` allowed runs each contact through the workflow at most once), `destination_inactive` (a `start_another_workflow` target that is not active), `loop_without_delay` (a `go_to_step` loop with no `time_delay`), `list_name_replaced`, `segment_name_replaced`, `unicode_needed`, `us_compliance_off` and `event_data_unavailable`.\n\nWith `workflow_id`, the body is checked as an edit of that workflow, exactly as `PUT /automation/workflows/{workflowId}` would apply it: send `version` and the integer IDs of the triggers and steps the edit keeps. A label written as a whole number, such as "3", is not a label: it is the id 3, so it names the existing trigger or step 3 (refused with `unknown_trigger_id` or `unknown_step_id` when there is none). Give new triggers and steps labels that contain a letter. The response then adds `changes`, `impact` (contacts waiting on steps the edit removes) and `current_version`, and a refusal of the edit (`version_conflict`, `unsupported_workflow`, `contacts_would_exit`) is returned as an error of a `valid: false` response. Without `workflow_id`, `version` and `confirm_contact_exit` are refused.\n',
      successDescription: 'Validation result. A 200 does not mean valid; read `valid`.',
    })
    .input(
      type({
        'workflow_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Name of the automation, as shown in Brevo. 1 to 255 characters.'),
        'description?': type('string').describe('Optional internal description of the automation'),
        'reentry?': type({
          'allowed?': type('boolean').describe(
            'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
          ),
          'delay?': type('string').describe(
            'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
          ),
        }).describe(
          'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
        ),
        triggers: type(
          type(
            type({
              'id?': type('number.integer | string').describe(
                'Only with `workflow_id` (a dry run of an edit). The integer id of an existing trigger, as `GET /automation/workflows/{workflowId}` returns it, keeps that trigger. Without an id, or with a text label, the trigger is new. With `workflow_id`, a label written as a whole number, such as "3", is the id 3: it names the existing trigger 3, or is refused with `unknown_trigger_id`.',
              ),
              type: type(
                "'added_to_lists' | 'order_created' | 'cart_updated' | 'custom_event' | 'contact_match_one_segment' | 'anniversary' | 'page_visited' | 'removed_from_lists' | 'manual_trigger'",
              ).describe('Trigger type, as listed by `GET /automation/catalog`'),
              'lists?': type(
                type({
                  id: type('number.integer >= 1').describe('List ID'),
                  name: type('string').describe(
                    "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                  ),
                }),
              )
                .array()
                .describe(
                  'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
                ),
              'event_name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe(
                  'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
                ),
              'segment?': type({
                id: type('number.integer >= 1').describe('Segment ID'),
                name: type('string').describe('Segment name'),
              }).describe(
                'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
              ),
              'schedule?': type('unknown').describe(
                'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
              ),
              'attribute?': type('string').describe(
                "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
              ),
              'when?': type("'same_day' | 'before_the_date' | 'after_the_date'").describe(
                'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
              ),
              'offset?': type({
                duration: type('number.integer >= 1').describe(
                  'How many units before or after the date',
                ),
                unit: type("'day' | 'week' | 'month'").describe('Unit of duration'),
              }).describe(
                'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
              ),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 3'))
          .describe(
            'What starts the automation: 1 to 3 trigger objects, each type at most once. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
          ),
        steps: type(
          type(
            type({
              id: type('number.integer | string').describe(
                'Your label for this step, unique in the request. 1 to 32 letters, digits, _ or -. Not stored; Brevo assigns the real step IDs. With `workflow_id` (a dry run of an edit), the integer id of an existing step, as `GET /automation/workflows/{workflowId}` returns it, keeps that step; a text label adds a new step. With `workflow_id`, a label written as a whole number, such as "3", is not a label: it is the id 3, which names the existing step 3 of `workflow_id`, or is refused with `unknown_step_id` when the workflow has no step 3.',
              ),
              type: type(
                "'send_email' | 'time_delay' | 'add_to_list' | 'remove_from_list' | 'update_contact_attribute' | 'call_webhook' | 'send_sms' | 'delete_contact' | 'blocklist_contact' | 'start_another_workflow' | 'go_to_step' | 'percentage_split'",
              ).describe('Step type, as listed by `GET /automation/catalog`'),
              next: type('number.integer | null | string | null').describe(
                'The id or label of the step that runs after this one, or null for the last step. Always send it. With `workflow_id`, an integer refers to an existing step.',
              ),
              'send_email?': type('unknown').describe(
                'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
              ),
              'time_delay?': type('unknown').describe(
                'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
              ),
              'add_to_list?': type('unknown').describe(
                'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
              ),
              'remove_from_list?': type('unknown').describe(
                'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
              ),
              'update_contact_attribute?': type('unknown').describe(
                'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
              ),
              'call_webhook?': type('unknown').describe(
                'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
              ),
              'send_sms?': type('unknown').describe(
                'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
              ),
              'delete_contact?': type('unknown').describe(
                'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
              ),
              'blocklist_contact?': type('unknown').describe(
                'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
              ),
              'start_another_workflow?': type('unknown').describe(
                'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
              ),
              'go_to_step?': type('unknown').describe(
                'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
              ),
              'percentage_split?': type('unknown').describe(
                'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
              ),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'What the automation does, 1 to 50 step objects, one after the other, divided into paths by a percentage_split: `{"id": "<your label>", "type": "<step type>", "<step type>": {<fields>}, "next": "<label of the next step>" or null}`. `id` is your own label (letters, digits, _ or -, unique), `next` is required: another step\'s id, or null for the last step of a path. A step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
          ),
        'version?': type('string').describe(
          'Only with `workflow_id`, and then required. The `version` that `GET /automation/workflows/{workflowId}` returned. Refused without `workflow_id`.',
        ),
        'confirm_contact_exit?': type('boolean').describe(
          'Only with `workflow_id`. True to accept that the contacts waiting on the removed steps leave the automation. Refused without `workflow_id`.',
        ),
      }),
    )
    .output(
      type({
        'valid?': type('boolean').describe(
          'True when `POST /automation/workflows` would accept this body',
        ),
        'errors?': type(type({ 'path?': 'string', 'code?': 'string', 'message?': 'string' }))
          .array()
          .describe(
            'Every problem found, each with the JSON `path` in the request (for example steps[2].time_delay.duration), a `code` (required, invalid_value, invalid_graph, unknown_field (a key the request does not have; `version` or `confirm_contact_exit` without `workflow_id` means an update body: validate it with `workflow_id`), unknown_step, unsupported_type, restricted_by_plan, not_available, event_not_found, template_not_found; with `workflow_id` also version_required, version_conflict, unsupported_workflow, unknown_step_id, unknown_trigger_id, unsupported_setting and contacts_would_exit) and a `message`. Empty when valid.\n',
          ),
        'warnings?': type(
          type({
            'path?': 'string',
            'code?': 'string',
            'message?': 'string',
            'template_id?': 'number.integer',
          }),
        )
          .array()
          .describe(
            "Problems that do not block the draft but should be resolved before activating it, each with `path`, `code` and `message`: template_inactive and template_no_sender (with `template_id`; a template made with `POST /smtp/templates` sends from the sender of its `senderId`, so pass an active sender from `GET /senders` when you make one), reentry_recommended (path triggers[i]) for an order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger when `reentry` is not allowed, because each contact will then run the workflow at most once, ever; list_name_replaced and segment_name_replaced (a list or segment name differs from the account's; the account's name is stored); unicode_needed (SMS content with characters outside the GSM 7-bit alphabet and unicode false); us_compliance_off (organisation_prefix or unsubscribe_instructions sent with manage_us_compliance false; they are not stored); event_data_unavailable (a call_webhook include_event_data, or SMS content with `{{ params.* }}` and no event_data, when not every trigger is an event: the event variables stay empty).\n",
          ),
        'definition?': AutomationWorkflowDefinitionSchema.describe(
          'When valid, the automation as it would be created or, with `workflow_id`, as it would be after the edit. Its `version` is only a preview of the version after the edit; never send it as `version` (send `current_version`).',
        ),
        'changes?': type('unknown').describe(
          'With `workflow_id` only. What the edit would do, as `PUT /automation/workflows/{workflowId}` returns it (workflow name_changed, description_changed and reentry_changed; triggers and steps kept, changed, added, replaced, removed, moved, where moved is a subset of kept; templates copied and kept)',
        ),
        'impact?': type('unknown').describe(
          'With `workflow_id` only. `{"waiting_contacts", "steps": [{id, type, waiting_contacts}]}`: the contacts waiting on steps the edit removes from an active or paused automation; they would leave it',
        ),
        'current_version?': type('string').describe(
          "With `workflow_id`, always (valid or not). The automation's stored version, the one to send as `version` to `PUT /automation/workflows/{workflowId}`; when it differs from the `version` you sent, the answer has a version_conflict error.",
        ),
        'unsupported?': type('unknown[]').describe(
          'With `workflow_id`, on an unsupported_workflow error only. The parts the public API cannot express, each `{kind (trigger, step, condition or workflow, as for more than 3 entry triggers), id, type, reason}`; the automation can only be edited in the Brevo editor.',
        ),
      }),
    ),
  getAutomationWorkflowsWorkflowId: oc
    .route({
      method: 'GET',
      path: '/automation/workflows/{workflowId}',
      tags: ['Automation'],
      summary: 'Get an automation workflow',
      description:
        "Returns how an automation workflow is built: its name, status, `editor_url` (the link that opens it in the Brevo automation editor), re-entry, and its triggers and steps in order, with their settings under the same names as `POST /automation/workflows` takes. It also returns `version`, which `PUT /automation/workflows/{workflowId}` needs.\n\nStep IDs are the ones Brevo assigned, not the labels sent at creation. Secrets are never returned: webhook `auth` and `headers` are left out, and a webhook `url` reads back as its origin only (`https://host`), because its path and query can hold a secret. Settings that are not stored are left out, and a trigger with `incomplete: true` (a custom event with no event picked, or a list trigger with no list) starts nothing. A `go_to_step` reads back with `next: null` and `go_to_step.step`; a `start_another_workflow` with the target's `workflow_name` and `step_name`; a `percentage_split` as `split.variants` and as `percentage_split`. Each email step's `message` has the `template_name` and `subject` of the email it sends.\n\nTo edit a workflow, call this with `format=request`: `request` is the body to edit and send to `PUT /automation/workflows/{workflowId}`, with the integer IDs of the existing triggers and steps.\n\nThe read view also returns steps set in the Brevo editor that the API cannot create, such as conditions and WhatsApp messages; their `type` is listed in the schema.\n",
      successDescription: 'The workflow; with `format=request`, as an editable body',
    })
    .input(
      type({
        workflowId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'format?': type("'request'"),
      }),
    )
    .output(type(AutomationWorkflowDefinitionSchema).or(AutomationWorkflowEditableSchema)),
  putAutomationWorkflowsWorkflowId: oc
    .route({
      method: 'PUT',
      path: '/automation/workflows/{workflowId}',
      tags: ['Automation'],
      summary: 'Update an automation workflow',
      description:
        'Replaces the definition of an existing automation workflow (a draft, an active or a paused one): its name, description, re-entry, triggers and steps. A `description` or `reentry` left out is removed. The status does not change: use `PUT /automation/workflows/{workflowId}/status` for that.\n\nStart from `GET /automation/workflows/{workflowId}?format=request`: its `request` is this body, with the `version` to send. The integer `id` of an existing trigger or step keeps it, and contacts waiting on a kept step stay on it; a text label, such as `reminder`, adds a new one; a stored trigger or step the body leaves out is removed. A label written as a whole number, such as "3", is not a label: it is the id 3, so it names the existing trigger or step 3 (refused with `unknown_trigger_id` or `unknown_step_id` when there is none). Give new triggers and steps labels that contain a letter. IDs are never reused, and a step whose type changes is replaced by a new step. A `send_email` step sent with the `template_id` it already uses keeps its copy of the template. A `call_webhook` step keeps its stored URL, auth and headers only when its `url` is sent back exactly as read (the origin); changing the URL of a webhook that has stored auth or headers without sending them again is refused with `unsupported_setting`.\n\nTo see what an edit would do without writing it, send the same body to `POST /automation/workflows/validate?workflow_id={workflowId}`.\n\nRefusals, with nothing changed: 409 `version_conflict` (the workflow changed since it was read: read it again and redo the edit), 409 `unsupported_workflow` (it has conditions or other parts the API cannot express, listed in `unsupported`: edit it in the Brevo automation editor), 409 `contacts_would_exit` (contacts wait on steps the edit removes from an active or paused workflow: send `confirm_contact_exit: true` to accept), and 400 with every problem and its path (`unknown_step_id`: an integer ID that is not a step of this workflow).\n',
      successDescription: 'Automation updated',
    })
    .input(
      type({
        workflowId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Name of the automation, as shown in Brevo. 1 to 255 characters.'),
        'description?': type('string').describe(
          'Optional internal description of the automation. The edit is a full replace, so leaving it out removes the stored description; `GET /automation/workflows/{workflowId}` with `format` request includes it in `request` when the automation has one, so keep it to keep it.',
        ),
        'reentry?': type({
          'allowed?': type('boolean').describe(
            'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
          ),
          'delay?': type('string').describe(
            'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
          ),
        }).describe(
          'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
        ),
        triggers: type(
          type(
            type({
              'id?': type('number.integer | string').describe(
                'Optional. The integer id of an existing trigger, as `GET /automation/workflows/{workflowId}` returns it, keeps that trigger. Without an id, or with a text label, the trigger is new. A label written as a whole number, such as "3", is the id 3: it names the existing trigger 3, or is refused with `unknown_trigger_id`.',
              ),
              type: type(
                "'added_to_lists' | 'order_created' | 'cart_updated' | 'custom_event' | 'contact_match_one_segment' | 'anniversary' | 'page_visited' | 'removed_from_lists' | 'manual_trigger'",
              ).describe('Trigger type, as listed by `GET /automation/catalog`'),
              'lists?': type(
                type({
                  id: type('number.integer >= 1').describe('List ID'),
                  name: type('string').describe(
                    "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                  ),
                }),
              )
                .array()
                .describe(
                  'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
                ),
              'event_name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe(
                  'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
                ),
              'segment?': type({
                id: type('number.integer >= 1').describe('Segment ID'),
                name: type('string').describe('Segment name'),
              }).describe(
                'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
              ),
              'schedule?': type('unknown').describe(
                'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
              ),
              'attribute?': type('string').describe(
                "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
              ),
              'when?': type("'same_day' | 'before_the_date' | 'after_the_date'").describe(
                'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
              ),
              'offset?': type({
                duration: type('number.integer >= 1').describe(
                  'How many units before or after the date',
                ),
                unit: type("'day' | 'week' | 'month'").describe('Unit of duration'),
              }).describe(
                'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
              ),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 3'))
          .describe(
            'The whole new list of triggers, 1 to 3 trigger objects, each type at most once. A trigger with the integer `id` that `GET /automation/workflows/{workflowId}` returned keeps that trigger; a trigger without `id` (or with a text label) is new; a stored trigger the body leaves out is removed. Ids are never reused. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
          ),
        steps: type(
          type(
            type({
              id: type('number.integer | string').describe(
                'The integer id of an existing step, as `GET /automation/workflows/{workflowId}` returns it, keeps that step; a text label (1 to 32 letters, digits, _ or -) adds a new step. Unique in the request. A label written as a whole number, such as "3", is not a label: it is the id 3, which names the existing step 3, or is refused with `unknown_step_id` when the workflow has no step 3.',
              ),
              type: type(
                "'send_email' | 'time_delay' | 'add_to_list' | 'remove_from_list' | 'update_contact_attribute' | 'call_webhook' | 'send_sms' | 'delete_contact' | 'blocklist_contact' | 'start_another_workflow' | 'go_to_step' | 'percentage_split'",
              ).describe('Step type, as listed by `GET /automation/catalog`'),
              next: type('number.integer | null | string | null').describe(
                'The id (integer) or label (text) of the step that runs after this one, or null for the last step. Always send it.',
              ),
              'send_email?': type('unknown').describe(
                'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
              ),
              'time_delay?': type('unknown').describe(
                'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
              ),
              'add_to_list?': type('unknown').describe(
                'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
              ),
              'remove_from_list?': type('unknown').describe(
                'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
              ),
              'update_contact_attribute?': type('unknown').describe(
                'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
              ),
              'call_webhook?': type('unknown').describe(
                'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
              ),
              'send_sms?': type('unknown').describe(
                'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
              ),
              'delete_contact?': type('unknown').describe(
                'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
              ),
              'blocklist_contact?': type('unknown').describe(
                'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
              ),
              'start_another_workflow?': type('unknown').describe(
                'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
              ),
              'go_to_step?': type('unknown').describe(
                'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
              ),
              'percentage_split?': type('unknown').describe(
                'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
              ),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'The whole new chain of steps, 1 to 50 step objects: `{"id": <id or label>, "type": "<step type>", "<step type>": {<fields>}, "next": <id or label of the next step> or null}`. `id`: the integer id of an existing step, as `GET /automation/workflows/{workflowId}` returned it, keeps that step and the contacts waiting on it; a text label (letters, digits, _ or -, such as "reminder") adds a new step; a stored step the body leaves out is removed, and contacts waiting on it leave the automation. Ids are never reused: a new step always gets a new id, and a step sent with another type than the stored one is replaced by a new step. A send_email step sent with the template_id it already uses (as `GET /automation/workflows/{workflowId}` returns it) keeps its copy of the template; another template_id is copied again. Changing only the tags, frequency_cap, send_window, cc or bcc of a send_email step keeps its copy and updates those settings; this is refused (`unsupported_setting`) when the step\'s template is a saved template rather than the automation\'s own copy, or when it would overwrite a stored setting that `GET /automation/workflows/{workflowId}` does not return. A send_sms step sent with the template_id it already uses (as `GET /automation/workflows/{workflowId}` returns it) also keeps its copy. Unique ids; a step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
          ),
        version: type('string').describe(
          'Required. The `version` that `GET /automation/workflows/{workflowId}` returned for this automation (with `format` request it is also inside `request`). An automation changed since that read is refused with 409 `version_conflict`.',
        ),
        'confirm_contact_exit?': type('boolean').describe(
          'Optional. True to accept that the contacts waiting on the steps this edit removes leave the automation (the count is in `impact` of a dry run). Without it, such an edit of an active or paused automation is refused with 409 `contacts_would_exit`.',
        ),
      }),
    )
    .output(
      type({
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the automation'),
        'status?': type('string').describe('Status of the automation, unchanged by the edit'),
        'version?': type('string').describe(
          'The new version, the one `GET /automation/workflows/{workflowId}` now returns; send it with the next edit',
        ),
        'warnings?': type(
          type({
            'path?': 'string',
            'code?': 'string',
            'message?': 'string',
            'template_id?': 'number.integer',
          }),
        )
          .array()
          .describe(
            'Problems that do not block, each with `path`, `code`, `message` and, for template warnings, `template_id`. The codes of validation with `workflow_id`, plus: `template_already_copied` (a step kept its copy of a template, so later edits of the source are not used); `contacts_may_exit` (steps of an active or paused workflow were removed, returned even when no contact was waiting on them); `restricted_by_plan`, `not_available`, `event_not_found`, `list_not_found`, `segment_not_found`, `attribute_not_found`, `workflow_not_found` and `workflow_step_not_found` on a trigger or step the edit kept unchanged (create would refuse them); and `propagation_incomplete` (the change is saved but may take up to an hour to reach running contacts; sending the same edit again repairs it).',
          ),
        'changes?': type('unknown').describe(
          'What the edit did: `workflow` `{"name_changed", "description_changed", "reentry_changed"}`; `triggers` and `steps` each `{"kept", "changed", "added" [{ref, id, type}], "replaced" [{old_id, old_type, id, type}], "removed", "moved"}` (`moved` is a subset of `kept`: kept nodes now at another place in the chain); and `templates` `{"copied" [{step_id, source_template_id, template_id}], "kept" [{step_id, template_id}]}`',
        ),
        'impact?': type('unknown').describe(
          '`{"waiting_contacts", "steps": [{id, type, waiting_contacts}]}`: the contacts that were waiting on removed steps of an active or paused automation',
        ),
        'definition?': AutomationWorkflowDefinitionSchema.describe(
          'The workflow after the edit, as `GET /automation/workflows/{workflowId}` returns it',
        ),
      }),
    ),
  getAutomationWorkflowsWorkflowIdMetrics: oc
    .route({
      method: 'GET',
      path: '/automation/workflows/{workflowId}/metrics',
      tags: ['Automation'],
      summary: 'Get the metrics of an automation workflow',
      description:
        'Returns the performance of one automation workflow over a date range: how many contacts started, finished or were suspended, how many are in it now, its conversions, and its message metrics per channel (email, SMS, WhatsApp, push). With `include=steps`, it also returns the contact count of every step and the message metrics of each message step.\n\nGive either `date_range`, or `from_date` and `to_date` together, or neither for all the data since the workflow was created. A metric that a channel does not report is `null`, never 0. Rates are fractions between 0 and 1, rounded to 4 decimals, and `null` when their denominator is 0.\n',
      successDescription: "The workflow's metrics over the date range",
    })
    .input(
      type({
        workflowId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'date_range?': type("'last_7_days' | 'last_30_days' | 'last_90_days'"),
        'from_date?': type('string'),
        'to_date?': type('string'),
        'include?': type("'steps'"),
      }),
    )
    .output(AutomationWorkflowMetricsSchema),
  putAutomationWorkflowsWorkflowIdStatus: oc
    .route({
      method: 'PUT',
      path: '/automation/workflows/{workflowId}/status',
      tags: ['Automation'],
      summary: 'Update the status of an automation workflow',
      description:
        'Activates (`active`), pauses (`pause`) or stops (`inactive`) an automation workflow.\n\n- `active` starts it for real contacts. Before activating, resolve the warnings returned when the workflow was created (for example an email template with no sender).\n- `pause` stops new contacts from entering. The contacts already in the workflow continue through it.\n- `inactive` stops the workflow, and every contact still in it leaves it. This cannot be undone for those contacts.\n\nA status change is applied asynchronously: while the previous one is still running, the request is refused with 409 `status_change_in_progress`; wait the `Retry-After` seconds and read the workflow to see its status.\n\nSome refusals currently come back as `{"error": "<text>"}`, without `code` and `message`: see the 400 and 500 responses.\n',
      successDescription: 'Status updated',
    })
    .input(
      type({
        workflowId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        status: type("'active' | 'pause' | 'inactive'").describe(
          'active starts the automation for real contacts; pause stops new contacts from entering while the contacts already in it continue; inactive stops it, and every contact still in it leaves the automation',
        ),
      }),
    )
    .output(
      type({
        'status?': type('boolean').describe('True when the status changed'),
        'reason?': type('string').describe('Why the status was not changed, when it was not'),
      }),
    ),
  getEmailCampaigns: oc
    .route({
      method: 'GET',
      path: '/emailCampaigns',
      tags: ['Email Campaigns'],
      summary: 'Return all your created email campaigns',
      description:
        '<Note>The response payload for this endpoint has changed\nYou now need to specify which type of statistics you would like to retrieve. For more information visit [this page](https://developers.brevo.com/changelog/get-all-marketing-campaigns).</Note>',
      successDescription: 'Email campaigns information',
    })
    .input(
      type({
        'type?': type("'classic' | 'trigger'"),
        'status?': type(
          "'suspended' | 'archive' | 'sent' | 'queued' | 'draft' | 'inProcess' | 'inReview' | 'cancelling' | 'cancelled'",
        ),
        'statistics?': type("'globalStats' | 'linksStats' | 'statsByDomain'"),
        'startDate?': type('string'),
        'endDate?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
        'excludeHtmlContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true | false'),
        'excludePdfAttachment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true | false'),
      }),
    )
    .output(
      type({
        'campaigns?': type(
          type(GetExtendedCampaignOverviewSchema).and(
            type({
              recipients: GetCampaignRecipientsSchema,
              'shareLink?': type('string.url').describe(
                'Link to share the campaign on social medias',
              ),
              statistics: GetExtendedCampaignStatsSchema,
            }),
          ),
        ).array(),
        'count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of Email campaigns retrieved'),
      }),
    ),
  postEmailCampaigns: oc
    .route({
      method: 'POST',
      path: '/emailCampaigns',
      tags: ['Email Campaigns'],
      summary: 'Create an email campaign',
      description:
        'Create a new email campaign. The campaign requires at minimum a name and sender details, and is created in draft status by default. You must provide email content via one of three mutually exclusive options: htmlContent (inline HTML), htmlUrl (remote URL), or templateId (existing template); additionally, A/B testing can be enabled by setting abTesting to true with subjectA and subjectB, but this is incompatible with sendAtBestTime.',
      successStatus: 201,
      successDescription: 'successfully created',
    })
    .input(
      type({
        'abTesting?': type('boolean').describe(
          'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
        ),
        'attachmentUrl?': type('string.url').describe(
          'Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
        ),
        'emailExpirationDate?': type({
          'duration?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 3600n || ctx.mustBe('at most 3600'))
            .describe(
              'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
            ),
          'unit?': type("'days' | 'weeks' | 'months'").describe('unit of the duration'),
        }).describe(
          'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy. Learn more about setting an email expiration date. For reference , ``https://help.brevo.com/hc/en-us/articles/4413566705298-Create-an-email-campaign``',
        ),
        'footer?': type('string').describe('Footer of the email campaign'),
        'header?': type('string').describe('Header of the email campaign'),
        'htmlContent?': type('string').describe(
          '**Mandatory if htmlUrl and templateId are empty.** Body of the message (HTML). Must have more than 10 characters and be less than 1MB in size. Cannot be used together with `htmlUrl` or `templateId`.\n',
        ),
        'htmlUrl?': type('string.url').describe(
          '**Mandatory if htmlContent and templateId are empty.** URL to the message (HTML). Cannot be used together with `htmlContent` or `templateId`. For example: **https://html.domain.com**\n',
        ),
        'increaseRate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
          .describe(
            '**Mandatory if ipWarmupEnable is set to true**. Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
          ),
        'initialQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            '**Mandatory if ipWarmupEnable is set to true**. Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
          ),
        'inlineImageActivation?': type('boolean').describe(
          'Use true to embedded the images in your email. Final size of the email should be less than **4MB**. Campaigns with embedded images can _not be sent to more than 5000 contacts_\n',
        ),
        'ipWarmupEnable?': type('boolean').describe(
          '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
        ),
        'mirrorActive?': type('boolean').describe('Use true to enable the mirror link'),
        name: type('string').describe('Name of the campaign'),
        'params?': type({ '[string]': 'unknown' }).describe(
          'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
        ),
        'previewText?': type('string').describe('Preview text or preheader of the email campaign'),
        'recipients?': type({
          'exclusionListIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe('List ids to exclude from the campaign'),
          'exclusionSegmentIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe('Segment ids which have to be excluded from a campaign.\n'),
          'listIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe(
              '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
            ),
          'segmentIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe(
              '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
            ),
        }).describe('Segment ids and List ids to include/exclude from campaign'),
        'replyTo?': type('string.email').describe(
          'Email on which the campaign recipients will be able to reply to',
        ),
        'scheduledAt?': type('string').describe(
          'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result**. If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part). For example: **2017-06-01T12:30:00+02:00**\n',
        ),
        'sendAtBestTime?': type('boolean').describe(
          'Set this to true if you want to send your campaign at best time.',
        ),
        sender: type({
          'email?': type('string.email').describe(
            'Sender email. Must be a valid email address. Cannot be used together with `id` in the same request.\n',
          ),
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Select the sender for the campaign on the basis of sender id. Cannot be used together with `email` in the same request. _In order to select a sender with a specific pool of IPs, dedicated IP users shall pass id (instead of email)._\n',
            ),
          'name?': type('string').describe('Sender Name'),
        }).describe(
          'Sender details including id or email and name (optional). Only one of either Sender’s email or Sender’s ID shall be passed in one request at a time. Passing both `email` and `id` will result in an error. For example: **{"name":"xyz", "email":"example@abc.com"}** or **{"name":"xyz", "id":123}**\n',
        ),
        'splitRule?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50'))
          .describe(
            "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
          ),
        'subject?': type('string').describe(
          'Subject of the campaign. **Mandatory if abTesting is false**. Ignored if abTesting is true.\n',
        ),
        'subjectA?': type('string').describe(
          'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
        ),
        'subjectB?': type('string').describe(
          'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
        ),
        'tag?': type('string').describe('Tag of the campaign'),
        'templateId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            '**Mandatory if htmlContent and htmlUrl are empty.** Id of the transactional email template with status _active_. Used to copy only its content fetched from htmlContent/htmlUrl to an email campaign for RSS feature. Cannot be used together with `htmlContent` or `htmlUrl`.\n',
          ),
        'toField?': type('string').describe(
          'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
        ),
        'unsubscriptionPageId?': type('string').describe(
          'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page. If not entered, then the default unsubscription page will be used.\n',
        ),
        'updateFormId?': type('string').describe(
          '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form. If not entered, then the default update profile form will be used.\n',
        ),
        'utmCampaign?': type('string').describe(
          'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
        ),
        'utmContent?': type('string').describe(
          'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
        ),
        'utmId?': type('string').describe(
          "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
        ),
        'utmMedium?': type('string').describe(
          "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
        ),
        'utmSource?': type('string').describe(
          "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
        ),
        'utmTerm?': type('string').describe(
          'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
        ),
        'winnerCriteria?': type("'open' | 'click'").describe(
          'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
        ),
        'winnerDelay?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 168n || ctx.mustBe('at most 168'))
          .describe(
            'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
          ),
      }),
    )
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the object created'),
      }),
    ),
  postEmailCampaignsImages: oc
    .route({
      method: 'POST',
      path: '/emailCampaigns/images',
      tags: ['Email Campaigns'],
      summary: "Upload an image to your account's image gallery",
      description:
        "Upload an image to your account''s image gallery by providing an absolute URL to the image. The maximum allowed image size is 2MB and supported formats are jpeg, jpg, png, bmp, and gif; local file uploads are not supported.",
      successStatus: 201,
      successDescription: 'Image has been successfully uploaded',
    })
    .input(
      type({
        imageUrl: type('string').describe(
          'The absolute url of the image (**no local file**). Maximum allowed size for image is **2MB**. Allowed extensions for images are: #### jpeg, jpg, png, bmp, gif.\n',
        ),
        'name?': type('string').describe(
          'Name shown in your Brevo image gallery. Include the file extension, e.g. product-banner.png',
        ),
      }),
    )
    .output(type({ 'url?': type('string').describe('URL of the image uploaded') })),
  getEmailCampaignsCampaignId: oc
    .route({
      method: 'GET',
      path: '/emailCampaigns/{campaignId}',
      tags: ['Email Campaigns'],
      summary: 'Get an email campaign report',
      description:
        'Retrieve detailed information about a specific email campaign by its ID, including recipients, statistics, and HTML content. Use the statistics query parameter to select which statistics to include (globalStats, linksStats, statsByDomain, statsByDevice, or statsByBrowser); statsByDevice and statsByBrowser are only available on this single-campaign endpoint. You can exclude HTML content from the response by setting excludeHtmlContent to true.',
      successDescription: 'Email campaign information',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'statistics?': type(
          "'globalStats' | 'linksStats' | 'statsByDomain' | 'statsByDevice' | 'statsByBrowser'",
        ),
        'excludeHtmlContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true | false'),
      }),
    )
    .output(
      type(GetExtendedCampaignOverviewSchema).and(
        type({
          recipients: GetCampaignRecipientsSchema,
          statistics: GetExtendedCampaignStatsSchema,
        }),
      ),
    ),
  putEmailCampaignsCampaignId: oc
    .route({
      method: 'PUT',
      path: '/emailCampaigns/{campaignId}',
      tags: ['Email Campaigns'],
      summary: 'Update an email campaign',
      description:
        "Update an existing email campaign''s properties such as name, subject, content, sender, recipients, schedule, and A/B testing configuration. The campaign must exist and the request body must contain at least one valid field to update. Only draft or scheduled campaigns can be modified; if sendAtBestTime is enabled, IP warmup will be automatically disabled.",
      successStatus: 204,
      successDescription: 'Email campaign updated',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'abTesting?': type('boolean').describe(
          'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
        ),
        'attachmentUrl?': type('string.url').describe(
          "Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
        ),
        'emailExpirationDate?': type({
          'duration?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 3600n || ctx.mustBe('at most 3600'))
            .describe(
              'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
            ),
          'unit?': type("'days' | 'weeks' | 'months'").describe('unit of the duration'),
        }).describe(
          'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy.',
        ),
        'footer?': type('string').describe('Footer of the email campaign'),
        'header?': type('string').describe('Header of the email campaign'),
        'htmlContent?': type('string').describe(
          'Body of the message (HTML version). If the campaign is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that campaign. **REQUIRED if htmlUrl is empty**\n',
        ),
        'htmlUrl?': type('string.url').describe(
          'Url which contents the body of the email message. **REQUIRED if htmlContent is empty**\n',
        ),
        'increaseRate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
          .describe(
            'Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
          ),
        'initialQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
          ),
        'inlineImageActivation?': type('boolean').describe(
          'Status of inline image. inlineImageActivation = false means image can’t be embedded, & inlineImageActivation = true means image can be embedded, in the email. You cannot send a campaign of more than **4MB** with images embedded in the email. Campaigns with the images embedded in the email _must be sent to less than 5000 contacts_.\n',
        ),
        'ipWarmupEnable?': type('boolean').describe(
          '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
        ),
        'mirrorActive?': type('boolean').describe(
          'Status of mirror links in campaign. mirrorActive = false means mirror links are deactivated, & mirrorActive = true means mirror links are activated, in the campaign',
        ),
        'name?': type('string').describe('Name of the campaign'),
        'params?': type({ '[string]': 'unknown' }).describe(
          'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
        ),
        'previewText?': type('string').describe('Preview text or preheader of the email campaign'),
        'recipients?': type({
          'exclusionListIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe('List ids which have to be excluded from a campaign'),
          'exclusionSegmentIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe('Segment ids which have to be excluded from a campaign.\n'),
          'listIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe(
              'Lists Ids to send the campaign to. **Campaign should only be updated with listIds if listIds were used to create it. REQUIRED if already not present in campaign and scheduledAt is not empty**\n',
            ),
          'segmentIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe(
              '**Mandatory if listIds are not used. Campaign should only be updated with segmentIds if segmentIds were used to create it.** Segment ids to send the campaign to.\n',
            ),
        }).describe('Segment ids and List ids to include/exclude from campaign'),
        'recurring?': type('boolean').describe(
          '**FOR TRIGGER ONLY !** Type of trigger campaign.recurring = false means contact can receive the same Trigger campaign only once, & recurring = true means contact can receive the same Trigger campaign several times\n',
        ),
        'replyTo?': type('string.email').describe(
          'Email on which campaign recipients will be able to reply to',
        ),
        'scheduledAt?': type('string').describe(
          'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.** If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part).\n',
        ),
        'sendAtBestTime?': type('boolean').describe(
          'Set this to true if you want to send your campaign at best time. Note:- **if true, warmup ip will be disabled.**\n',
        ),
        'sender?': type({
          'email?': type('string.email').describe(
            'Sender email from which the campaign emails are sent',
          ),
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Select the sender for the campaign on the basis of sender id. **In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)**.\n',
            ),
          'name?': type('string').describe('Sender Name from which the campaign emails are sent'),
        }).describe(
          'Sender details including id or email and name (optional). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
        ),
        'splitRule?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50'))
          .describe(
            "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
          ),
        'subject?': type('string').describe('Subject of the campaign'),
        'subjectA?': type('string').describe(
          'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
        ),
        'subjectB?': type('string').describe(
          'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
        ),
        'tag?': type('string').describe('Tag of the campaign'),
        'toField?': type('string').describe(
          'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
        ),
        'unsubscriptionPageId?': type('string').describe(
          'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page.\n',
        ),
        'updateFormId?': type('string').describe(
          '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form.\n',
        ),
        'utmCampaign?': type('string').describe(
          'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
        ),
        'utmContent?': type('string').describe(
          'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
        ),
        'utmId?': type('string').describe(
          "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
        ),
        'utmMedium?': type('string').describe(
          "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
        ),
        'utmSource?': type('string').describe(
          "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
        ),
        'utmTerm?': type('string').describe(
          'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
        ),
        'winnerCriteria?': type("'open' | 'click'").describe(
          'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
        ),
        'winnerDelay?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 168n || ctx.mustBe('at most 168'))
          .describe(
            'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
          ),
      }),
    ),
  deleteEmailCampaignsCampaignId: oc
    .route({
      method: 'DELETE',
      path: '/emailCampaigns/{campaignId}',
      tags: ['Email Campaigns'],
      summary: 'Delete an email campaign',
      description:
        'Delete an email campaign by its campaign ID. Only campaigns that have not been scheduled can be deleted; attempting to delete a campaign that has already been scheduled will return a 403 permission denied error. Related data in templates, newsletter builder, and schedule collections is also cleaned up.',
      successStatus: 204,
      successDescription: 'Email campaign has been deleted',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getEmailCampaignsCampaignIdAbTestCampaignResult: oc
    .route({
      method: 'GET',
      path: '/emailCampaigns/{campaignId}/abTestCampaignResult',
      tags: ['Email Campaigns'],
      summary: 'Get an A/B test email campaign results',
      description: 'Obtain winning version of an A/B test email campaign',
      successDescription: 'A/B test email campaign Result',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'clickRate?': type('string').describe('Click rate for current winning version'),
        'clickedLinks?': type({
          'Version A': AbTestVersionClicksSchema,
          'Version B': AbTestVersionClicksSchema,
        }),
        'openRate?': type('string').describe('Open rate for current winning version'),
        'statistics?': type({
          clicks: AbTestVersionStatsSchema,
          complaints: AbTestVersionStatsSchema,
          hardBounces: AbTestVersionStatsSchema,
          openers: AbTestVersionStatsSchema,
          softBounces: AbTestVersionStatsSchema,
          unsubscribed: AbTestVersionStatsSchema,
        }),
        'winningCriteria?': type("'Open' | 'Click'").describe(
          'Criteria chosen for winning version (Open/Click)',
        ),
        'winningSubjectLine?': type('string').describe('Subject Line of current winning version'),
        'winningVersion?': type("'notAvailable' | 'pending' | 'tie' | 'A' | 'B'").describe(
          'Winning Campaign Info. pending = Campaign has been picked for sending and winning version is yet to be decided, tie = A tie happened between both the versions, notAvailable = Campaign has not yet been picked for sending.',
        ),
        'winningVersionRate?': type('string').describe('Open/Click rate for the winner version'),
      }),
    ),
  postEmailCampaignsCampaignIdExportRecipients: oc
    .route({
      method: 'POST',
      path: '/emailCampaigns/{campaignId}/exportRecipients',
      tags: ['Email Campaigns'],
      summary: 'Export the recipients of an email campaign',
      description:
        'Export the recipients of a sent email campaign as an asynchronous process, filtered by recipient type (e.g. openers, clickers, hardBounces). The recipientsType field is required and determines which subset of recipients to export. An optional notifyURL webhook will be called once the export is complete, and the response returns a processId to track the export status.',
      successStatus: 202,
      successDescription: 'process id created',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'notifyURL?': type('string.url').describe(
          'Webhook called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
        ),
        recipientsType: type(
          "'all' | 'nonClickers' | 'nonOpeners' | 'clickers' | 'openers' | 'softBounces' | 'hardBounces' | 'unsubscribed'",
        ).describe('Type of recipients to export for a campaign'),
      }),
    )
    .output(
      type({
        processId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the process created'),
      }),
    ),
  postEmailCampaignsCampaignIdSendNow: oc
    .route({
      method: 'POST',
      path: '/emailCampaigns/{campaignId}/sendNow',
      tags: ['Email Campaigns'],
      summary: 'Send an email campaign immediately, based on campaignId',
      description:
        "Send an existing email campaign immediately by scheduling it for the current time. The campaign must have valid recipients and content configured before sending. The system verifies your account''s send limit and credit balance before dispatching; if credits are insufficient, a 402 error is returned.",
      successStatus: 204,
      successDescription: 'Email campaign has been scheduled',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  postEmailCampaignsCampaignIdSendReport: oc
    .route({
      method: 'POST',
      path: '/emailCampaigns/{campaignId}/sendReport',
      tags: ['Email Campaigns'],
      summary: 'Send the report of a campaign',
      description: 'A PDF will be sent to the specified email addresses',
      successStatus: 204,
      successDescription: 'Report has been successfully sent to the defined recipients',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        email: type({
          body: type('string').describe('Custom text message to be presented in the report email.'),
          to: type(type('string.email').describe('Email address of the recipient'))
            .array()
            .describe('Email addresses of the recipients'),
        }).describe('Custom attributes for the report email.'),
        'language?': type("'fr' | 'es' | 'pt' | 'it' | 'de' | 'en'").describe(
          'Language of email content for campaign report sending.',
        ),
      }),
    ),
  postEmailCampaignsCampaignIdSendTest: oc
    .route({
      method: 'POST',
      path: '/emailCampaigns/{campaignId}/sendTest',
      tags: ['Email Campaigns'],
      summary: 'Send an email campaign to your test list',
      description:
        'Send a test version of an email campaign to specified email addresses or your entire test list. If the emailTo array is left empty, the test mail will be sent to all addresses in your test list. You can send a maximum of 50 test emails per day.',
      successStatus: 204,
      successDescription: 'Test email has been sent successfully to all recipients',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'emailTo?': type(type('string.email').describe('Email addres of the recipient'))
          .array()
          .describe(
            'List of the email addresses of the recipients whom you wish to send the test mail. _If left empty, the test mail will be sent to your entire test list. You can not send more than 50 test emails per day_.\n',
          ),
      }),
    ),
  getEmailCampaignsCampaignIdSharedUrl: oc
    .route({
      method: 'GET',
      path: '/emailCampaigns/{campaignId}/sharedUrl',
      tags: ['Email Campaigns'],
      summary: 'Get a shared template url',
      description:
        'Get a unique URL to share & import an email template from one Brevo account to another.',
      successDescription: 'Shared template URL information',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        sharedUrl: type('string.url').describe(
          'A unique URL for the email campaign or transactional template. This URL can be shared with other Brevo users.',
        ),
      }),
    ),
  putEmailCampaignsCampaignIdStatus: oc
    .route({
      method: 'PUT',
      path: '/emailCampaigns/{campaignId}/status',
      tags: ['Email Campaigns'],
      summary: 'Update an email campaign status',
      description:
        'Update the status of an email campaign, such as suspending, archiving, or replicating it. Available status values include suspended, archive, darchive, sent, queued, replicate, replicateTemplate, cancel, and draft. Note that the replicateTemplate status is only available for template type campaigns.',
      successStatus: 204,
      successDescription: 'The campaign status has been updated successfully',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'status?': type(
          "'suspended' | 'archive' | 'darchive' | 'sent' | 'queued' | 'replicate' | 'replicateTemplate' | 'cancel' | 'draft'",
        ).describe(
          'Note:- **replicateTemplate** status will be available **only for template type campaigns.**\n',
        ),
      }),
    ),
  getSmsCampaigns: oc
    .route({
      method: 'GET',
      path: '/smsCampaigns',
      tags: ['SMS Campaigns'],
      summary: 'Returns the information for all your created SMS campaigns',
      description:
        'Retrieve a paginated list of all your SMS campaigns with their statistics and recipient information. Results can be filtered by status and date range, with a default limit of 500 and maximum of 1000 per page. The sort order defaults to descending by creation date; date filters are only available when status is not passed or is set to sent.',
      successDescription: 'SMS campaigns information',
    })
    .input(
      type({
        'status?': type("'suspended' | 'archive' | 'sent' | 'queued' | 'draft' | 'inProcess'"),
        'startDate?': type('string'),
        'endDate?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(
      type({
        'campaigns?': type(
          type(GetSmsCampaignOverviewSchema).and(
            type({
              recipients: GetCampaignRecipientsSchema,
              statistics: GetSmsCampaignStatsSchema,
            }),
          ),
        ).array(),
        'count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of SMS campaigns retrieved'),
      }),
    ),
  postSmsCampaigns: oc
    .route({
      method: 'POST',
      path: '/smsCampaigns',
      tags: ['SMS Campaigns'],
      summary: 'Creates an SMS campaign',
      description:
        'Create a new SMS campaign with the required name, sender, and content fields. The sender name is limited to 11 alphanumeric characters or 15 numeric characters, and the content should stay within 160 characters per SMS segment. If a scheduledAt date is provided, listIds in recipients become mandatory; accounts under validation are limited to 4 total campaigns and campaigns with more than 10 recipients will be saved as draft.',
      successStatus: 201,
      successDescription: 'successfully created',
    })
    .input(
      type({
        content: type('string').describe(
          'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS.\n',
        ),
        name: type('string').describe('Name of the campaign'),
        'organisationPrefix?': type('string').describe(
          'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
        ),
        'recipients?': type({
          'exclusionListIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('List Id to exclude from the campaign'),
          )
            .array()
            .describe('List ids which have to be excluded from a campaign'),
          listIds: type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('List Id to send the campaign to'),
          )
            .array()
            .describe(
              'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
            ),
        }),
        'scheduledAt?': type('string').describe(
          'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
        ),
        sender: type('string')
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe(
            'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
          ),
        'unicodeEnabled?': type('boolean').describe(
          'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
        ),
        'unsubscribeInstruction?': type('string').describe(
          'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
        ),
      }),
    )
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the object created'),
      }),
    ),
  getSmsCampaignsCampaignId: oc
    .route({
      method: 'GET',
      path: '/smsCampaigns/{campaignId}',
      tags: ['SMS Campaigns'],
      summary: 'Get an SMS campaign',
      description:
        'Retrieve detailed information about a specific SMS campaign by its ID, including campaign content, sender, recipients with list names, statistics (delivered, sent, bounces, unsubscriptions, answered), and tags. Unlike the list endpoint, recipients are returned as objects with id and name fields rather than plain IDs.',
      successDescription: 'SMS campaign information',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type(GetSmsCampaignOverviewSchema).and(
        type({
          recipients: type({
            'exclusionLists?': type(
              type({
                'id?': type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('ID of the exclusion list'),
                'name?': type('string').describe('Name of the exclusion list'),
              }),
            ).array(),
            'lists?': type(
              type({
                'id?': type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('ID of the list'),
                'name?': type('string').describe('Name of the list'),
              }),
            ).array(),
          }).describe(
            'Recipients of the SMS campaign. For a single campaign, lists and exclusion lists are returned as objects with id and name.',
          ),
          statistics: GetSmsCampaignStatsSchema,
          'tags?': type(type('string').describe('Tag name'))
            .array()
            .describe(
              'Tags (labels) associated with the SMS campaign. Only available when retrieving a single campaign.',
            ),
        }),
      ),
    ),
  putSmsCampaignsCampaignId: oc
    .route({
      method: 'PUT',
      path: '/smsCampaigns/{campaignId}',
      tags: ['SMS Campaigns'],
      summary: 'Update an SMS campaign',
      description:
        "Update an existing SMS campaign''s properties such as name, sender, content, recipients, scheduled date, organisation prefix, and unsubscribe instructions. The request body must contain at least one valid field to update. The campaign must exist and must be of type SMS; if a scheduledAt is provided, valid recipients must be present either in the request or already configured on the campaign.",
      successStatus: 204,
      successDescription: 'SMS campaign updated',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'content?': type('string').describe(
          'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS\n',
        ),
        'name?': type('string').describe('Name of the campaign'),
        'organisationPrefix?': type('string').describe(
          'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
        ),
        'recipients?': type({
          'exclusionListIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('List Id to exclude from the campaign'),
          )
            .array()
            .describe('List ids which have to be excluded from a campaign'),
          listIds: type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('List Id to send the campaign to'),
          )
            .array()
            .describe(
              'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
            ),
        }),
        'scheduledAt?': type('string').describe(
          'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
        ),
        'sender?': type('string')
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe(
            'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
          ),
        'unicodeEnabled?': type('boolean').describe(
          'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
        ),
        'unsubscribeInstruction?': type('string').describe(
          'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
        ),
      }),
    ),
  deleteSmsCampaignsCampaignId: oc
    .route({
      method: 'DELETE',
      path: '/smsCampaigns/{campaignId}',
      tags: ['SMS Campaigns'],
      summary: 'Delete an SMS campaign',
      description:
        'Delete an SMS campaign by its campaign ID. Only campaigns that have not been scheduled or sent can be deleted; attempting to delete a campaign that is queued, in process, or has been sent with recipients will return a 403 permission denied error.',
      successStatus: 204,
      successDescription: 'SMS campaign has been deleted',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  postSmsCampaignsCampaignIdExportRecipients: oc
    .route({
      method: 'POST',
      path: '/smsCampaigns/{campaignId}/exportRecipients',
      tags: ['SMS Campaigns'],
      summary: "Export an SMS campaign's recipients",
      description:
        'It returns the background process ID which on completion calls the notify URL that you have set in the input.',
      successStatus: 202,
      successDescription: 'process id created',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'notifyURL?': type('string.url').describe(
          'URL that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
        ),
        recipientsType: type(
          "'all' | 'delivered' | 'answered' | 'softBounces' | 'hardBounces' | 'unsubscribed'",
        ).describe('Filter the recipients based on how they interacted with the campaign'),
      }),
    )
    .output(
      type({
        processId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the process created'),
      }),
    ),
  postSmsCampaignsCampaignIdSendNow: oc
    .route({
      method: 'POST',
      path: '/smsCampaigns/{campaignId}/sendNow',
      tags: ['SMS Campaigns'],
      summary: 'Send your SMS campaign immediately',
      description:
        "Send an existing SMS campaign immediately by scheduling it for the current time. The system verifies your account''s SMS credit balance before dispatching; if credits are insufficient or the remaining credit is less than the number of recipients, a 402 error is returned. The campaign must have valid recipients and content already configured.",
      successStatus: 204,
      successDescription: 'SMS campaign has been scheduled',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  postSmsCampaignsCampaignIdSendReport: oc
    .route({
      method: 'POST',
      path: '/smsCampaigns/{campaignId}/sendReport',
      tags: ['SMS Campaigns'],
      summary: "Send an SMS campaign's report",
      description:
        'Send report of Sent and Archived campaign, to the specified email addresses, with respective data and a pdf attachment in detail.',
      successStatus: 204,
      successDescription: 'Report has been successfully sent to the defined recipients',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        email: type({
          body: type('string').describe('Custom text message to be presented in the report email.'),
          to: type(type('string.email').describe('Email address of the recipient'))
            .array()
            .describe('Email addresses of the recipients'),
        }).describe('Custom attributes for the report email.'),
        'language?': type("'fr' | 'es' | 'pt' | 'it' | 'de' | 'en'").describe(
          'Language of email content for campaign report sending.',
        ),
      }),
    ),
  postSmsCampaignsCampaignIdSendTest: oc
    .route({
      method: 'POST',
      path: '/smsCampaigns/{campaignId}/sendTest',
      tags: ['SMS Campaigns'],
      summary: 'Send a test SMS campaign',
      description:
        'Send a test SMS to a specified phone number to preview the campaign before sending it to all recipients. The phone number must belong to one of your existing contacts in your Brevo account and must not be blacklisted. The number should include the country code (e.g. 33689965433).',
      successStatus: 204,
      successDescription: 'Test SMS has been sent successfully to the recipient',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'phoneNumber?': type('string').describe(
          'Mobile number of the recipient with the country code. This number **must belong to one of your contacts in Brevo account and must not be blacklisted**\n',
        ),
      }),
    ),
  putSmsCampaignsCampaignIdStatus: oc
    .route({
      method: 'PUT',
      path: '/smsCampaigns/{campaignId}/status',
      tags: ['SMS Campaigns'],
      summary: "Update a campaign's status",
      description:
        'Update the status of an SMS campaign, such as suspending, archiving, or replicating it. Available status values include suspended, archive, darchive, sent, queued, replicate, replicateTemplate, cancel, and draft. Note that the replicateTemplate status is only available for template type campaigns.',
      successStatus: 204,
      successDescription: 'The campaign status has been updated successfully',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'status?': type(
          "'suspended' | 'archive' | 'darchive' | 'sent' | 'queued' | 'replicate' | 'replicateTemplate' | 'cancel' | 'draft'",
        ).describe(
          'Note:- **replicateTemplate** status will be available **only for template type campaigns.**\n',
        ),
      }),
    ),
  getWhatsappCampaigns: oc
    .route({
      method: 'GET',
      path: '/whatsappCampaigns',
      tags: ['WhatsApp Campaigns'],
      summary: 'Return all your created WhatsApp campaigns',
      description:
        'Retrieve a paginated list of all your WhatsApp campaigns with their statistics and metadata. Results can be filtered by creation date range using startDate and endDate, with a default limit of 50 and maximum of 100 per page. The sort order defaults to descending by modification date.',
      successDescription: 'WhatsApp campaigns information',
    })
    .input(
      type({
        'startDate?': type('string'),
        'endDate?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(
      type({
        'campaigns?': type(
          type({
            campaignName: type('string').describe('Name of the WhatsApp Campaign'),
            campaignStatus: type(
              "'draft' | 'scheduled' | 'pending' | 'approved' | 'running' | 'suspended' | 'rejected' | 'sent'",
            ).describe('Status of the Whatsapp Campaign'),
            createdAt: type('string').describe(
              'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
            ),
            'errorReason?': type('string').describe(
              'Error Reason associated with the WhatsApp campaign sending',
            ),
            id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the WhatsApp Campaign'),
            'invalidatedContacts?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Count of invalidated contacts'),
            modifiedAt: type('string').describe(
              'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
            ),
            'readPercentage?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Read percentage of the the whatsapp campaign created'),
            scheduledAt: type('string').describe(
              'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
            ),
            'stats?': WhatsappCampStatsSchema,
            templateId: type('string').describe('Id of the WhatsApp template'),
          }),
        ).array(),
        'count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of WhatsApp campaigns retrieved'),
      }),
    ),
  postWhatsappCampaigns: oc
    .route({
      method: 'POST',
      path: '/whatsappCampaigns',
      tags: ['WhatsApp Campaigns'],
      summary: 'Create and Send a WhatsApp campaign',
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating Whatsapp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>\n<Note>This API requires the List and Segment ids as recipients in Body params.You can use the below Contact endpoints to get the required information.\n[Get all the Lists](https://developers.brevo.com/reference/getlists-1)\n[Get all the Segments](https://developers.brevo.com/reference/getsegments)</Note>',
      successStatus: 201,
      successDescription: 'successfully created',
    })
    .input(
      type({
        name: type('string').describe('Name of the WhatsApp campaign creation'),
        recipients: type({
          'excludedListIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe('List ids to exclude from the campaign'),
          'listIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe(
              '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
            ),
          'segments?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe(
              '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
            ),
        }).describe('Segment ids and List ids to include/exclude from campaign'),
        scheduledAt: type('string').describe(
          'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00**\n',
        ),
        templateId: type('number.integer').describe(
          'Id of the WhatsApp template in **approved** state',
        ),
      }),
    )
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the object created'),
      }),
    ),
  getWhatsappCampaignsConfig: oc
    .route({
      method: 'GET',
      path: '/whatsappCampaigns/config',
      tags: ['WhatsApp Campaigns'],
      summary: 'Get your WhatsApp API account information',
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating WhatsApp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>',
      successDescription: 'Get all the information of your WhatsApp API account',
    })
    .output(
      type({
        'businessStatus?': type('string').describe(
          'Verification status information of the Business account',
        ),
        'phoneNumberNameStatus?': type("'APPROVED' | 'PENDING' | 'REJECTED'").describe(
          'Status of the name associated with WhatsApp Phone number',
        ),
        'phoneNumberQuality?': type("'GREEN' | 'YELLOW' | 'RED'").describe(
          'Quality status of phone number associated with WhatsApp account. There are three quality ratings. example - **High (GREEN) , Medium (YELLOW) and Low(RED)**',
        ),
        'sendingLimit?': type('string').describe('Sending limit of the WhatsApp account'),
        'whatsappBusinessAccountId?': type('string').describe(
          'Id of the WhatsApp business account',
        ),
        'whatsappBusinessAccountStatus?': type("'APPROVED' | 'PENDING' | 'REJECTED'").describe(
          'Status information related to WhatsApp Api account',
        ),
      }),
    ),
  postWhatsappCampaignsTemplate: oc
    .route({
      method: 'POST',
      path: '/whatsappCampaigns/template',
      tags: ['WhatsApp Campaigns'],
      summary: 'Create a WhatsApp template',
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating WhatsApp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>',
      successStatus: 201,
      successDescription: 'successfully created',
    })
    .input(
      type({
        bodyText: type('string').describe(
          'Body of the template. **Maximum allowed characters are 1024**',
        ),
        category: type("'MARKETING' | 'UTILITY'").describe('Category of the template'),
        'headerText?': type('string').describe(
          'Text content of the header in the template.  **Maximum allowed characters are 45** **Use this field to add text content in template header and if mediaUrl is empty**\n',
        ),
        language: type('string').describe(
          'Language of the template. For Example :\n**en** for English\n',
        ),
        'mediaUrl?': type('string').describe(
          'Absolute url of the media file **(no local file)** for the header. **Use this field in you want to add media in Template header and headerText is empty** Allowed extensions for media files are: #### jpeg | png | mp4 | pdf\n',
        ),
        name: type('string').describe('Name of the template'),
        'source?': type("'Automation' | 'Conversations'").describe('source of the template'),
      }),
    )
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the object created'),
      }),
    ),
  getWhatsappCampaignsTemplateList: oc
    .route({
      method: 'GET',
      path: '/whatsappCampaigns/template-list',
      tags: ['WhatsApp Campaigns'],
      summary: 'Return all your created WhatsApp templates',
      description:
        'Retrieve a paginated list of all your WhatsApp templates with their status, category, language, and metadata. Results can be filtered by creation date range and optionally by source (Automation or Conversations), with a default limit of 50 and maximum of 100 per page. The sort order defaults to descending by modification date.',
      successDescription: 'WhatsApp templates informations',
    })
    .input(
      type({
        'startDate?': type('string'),
        'endDate?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
        'source?': type("'Automation' | 'Conversations'"),
      }),
    )
    .output(
      type({
        'count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of whatsApp templates retrieved'),
        'templates?': type(
          type({
            category: type('string').describe('category of the template'),
            createdAt: type('string').describe(
              'Creation UTC date-time of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
            ),
            'errorReason?': type('string').describe('Error reason in the template creation'),
            id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the whatsApp template'),
            language: type('string').describe('Language in which template exists'),
            modifiedAt: type('string').describe(
              'UTC date-time of last modification of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
            ),
            name: type('string').describe('Name of the whatsApp template'),
            status: type('string').describe('Status of the whatsApp template'),
            type: type('string').describe('Type of the whatsApp template'),
          }),
        ).array(),
      }),
    ),
  postWhatsappCampaignsTemplateApprovalTemplateId: oc
    .route({
      method: 'POST',
      path: '/whatsappCampaigns/template/approval/{templateId}',
      tags: ['WhatsApp Campaigns'],
      summary: 'Send your WhatsApp template for approval',
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating WhatsApp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>',
      successDescription: 'WhatsApp template sent for approval',
    })
    .input(
      type({
        templateId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getWhatsappCampaignsCampaignId: oc
    .route({
      method: 'GET',
      path: '/whatsappCampaigns/{campaignId}',
      tags: ['WhatsApp Campaigns'],
      summary: 'Get a WhatsApp campaign',
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating Whatsapp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>\n<Note>This API requires the List and Segment ids as recipients in Body params.You can use the below Contact endpoints to get the required information.\n[Get all the Lists](https://developers.brevo.com/reference/getlists-1)\n[Get all the Segments](https://developers.brevo.com/reference/getsegments)</Note>',
      successDescription: 'Get whatsApp campaign information on the basis of campaignId',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        campaignName: type('string').describe('Name of the WhatsApp Campaign'),
        campaignStatus: type(
          "'draft' | 'scheduled' | 'pending' | 'approved' | 'running' | 'suspended' | 'rejected' | 'sent'",
        ).describe('Status of the WhatsApp Campaign'),
        createdAt: type('string').describe(
          'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the WhatsApp Campaign'),
        modifiedAt: type('string').describe(
          'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        ),
        'scheduledAt?': type('string').describe(
          'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
        ),
        recipients: type({
          'excludedLists?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe('List of excluded list IDs'),
          'includedLists?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe('List of included list IDs'),
          'segments?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe('List of segment IDs'),
          'type?': type('string').describe('Type of recipients (list or segment)'),
        }).describe('Recipients of the WhatsApp Campaign'),
        senderNumber: type('string').describe('Sender of the WhatsApp Campaign'),
        'stats?': WhatsappCampStatsSchema,
        template: type({
          'body_variables?': type(VariablesItemsSchema)
            .array()
            .describe('array of variables item variables'),
          'button_type?': 'string',
          'category?': type('string').describe('description of the template'),
          'components?': type(type({ 'text?': 'string', 'type?': 'string' }))
            .array()
            .describe('array of component item objects'),
          'contains_button?': 'boolean',
          'display_header?': 'boolean',
          'header_type?': type('string').describe('type of header'),
          'header_variables?': type(VariablesItemsSchema)
            .array()
            .describe('array of variables item object'),
          'hide_footer?': 'boolean',
          'language?': type('string').describe('language of the template'),
          'name?': type('string').describe('name of the template'),
        }),
      }),
    ),
  putWhatsappCampaignsCampaignId: oc
    .route({
      method: 'PUT',
      path: '/whatsappCampaigns/{campaignId}',
      tags: ['WhatsApp Campaigns'],
      summary: 'Update a WhatsApp campaign',
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating Whatsapp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>\n<Note>This API requires the List and Segment ids as recipients in Body params.You can use the below Contact endpoints to get the required information.\n[Get all the Lists](https://developers.brevo.com/reference/getlists-1)\n[Get all the Segments](https://developers.brevo.com/reference/getsegments)</Note>',
      successStatus: 204,
      successDescription: 'WhatsApp campaign has been deleted',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'campaignName?': type('string').describe('Name of the campaign'),
        'campaignStatus?': type("'scheduled' | 'suspended'").describe('Status of the campaign'),
        'recipients?': type({
          'excludedListIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe('List ids to exclude from the campaign'),
          'listIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe(
              '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
            ),
          'segments?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe(
              '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
            ),
        }).describe('Segment ids and List ids to include/exclude from campaign'),
        'rescheduleFor?': type('string').describe(
          'Reschedule the sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of campaign. **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00** Use this field to update the scheduledAt of any existing draft or scheduled WhatsApp campaign.\n',
        ),
      }),
    ),
  deleteWhatsappCampaignsCampaignId: oc
    .route({
      method: 'DELETE',
      path: '/whatsappCampaigns/{campaignId}',
      tags: ['WhatsApp Campaigns'],
      summary: 'Delete a WhatsApp campaign',
      description:
        'Delete a WhatsApp campaign by its campaign ID. The campaign must exist; if the campaign ID is not found, a 404 error is returned. This action is permanent and cannot be undone.',
      successStatus: 204,
      successDescription: 'WhatsApp campaign has been deleted',
    })
    .input(
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getCompanies: oc
    .route({
      method: 'GET',
      path: '/companies',
      tags: ['Companies'],
      summary: 'Get all Companies',
      description:
        'Retrieve a paginated list of companies with optional filtering, sorting, and search capabilities. Results are sorted by creation date in descending order by default, and can be filtered by attributes, linked contacts, linked deals, or modification/creation timestamps.',
      successDescription: 'Returns companies list with filters',
    })
    .input(
      type({
        'filters[attributes.name]?': type('string'),
        'linkedContactsIds?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'linkedDealsIds?': type('string'),
        'modifiedSince?': type('string'),
        'createdSince?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
        'sortBy?': type('string'),
      }),
    )
    .output(
      type({ 'items?': type(CompanySchema).array().describe('List of companies') }).describe(
        'List of companies',
      ),
    ),
  postCompanies: oc
    .route({
      method: 'POST',
      path: '/companies',
      tags: ['Companies'],
      summary: 'Create a company',
      description:
        'Create a new CRM company with the specified name, attributes, and optional associations to contacts and deals. The company name is required, and you can optionally provide a country code when a phone number attribute is included.',
      successDescription: 'Created new Company',
    })
    .input(
      type({
        'attributes?': type({}).describe('Attributes for company creation'),
        'countryCode?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Country code if phone_number is passed in attributes.'),
        'linkedContactsIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Contact ids to be linked with company'),
        'linkedDealsIds?': type('string[]').describe('Deal ids to be linked with company'),
        name: type('string').describe('Name of company'),
      }),
    )
    .output(
      type({ id: type('string').describe('Unique company id') }).describe('Created company id'),
    ),
  postCompaniesImport: oc
    .route({
      method: 'POST',
      path: '/companies/import',
      tags: ['Companies'],
      summary: 'Import companies(creation and updation)',
      description: 'Import companies from a CSV file with mapping options.',
      successDescription: 'Successfully imported companies',
    })
    .output(
      type({ 'processId?': type('number.integer').describe('The ID of the import process') }),
    ),
  patchCompaniesLinkUnlinkId: oc
    .route({
      method: 'PATCH',
      path: '/companies/link-unlink/{id}',
      tags: ['Companies'],
      summary: 'Link and Unlink company with contact and deal',
      description:
        'Link or unlink contacts and deals with a specific company in a single request. You can simultaneously link new contacts/deals and unlink existing ones by providing the respective ID arrays in the request body.',
      successStatus: 204,
      successDescription: 'Successfully linked/unlinked contacts and deals with the company.',
    })
    .input(
      type({
        id: type('string'),
        'linkContactIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Contact ids for contacts to be linked with company'),
        'linkDealsIds?': type('string[]').describe('Deal ids for deals to be linked with company'),
        'unlinkContactIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Contact ids for contacts to be unlinked from company'),
        'unlinkDealsIds?': type('string[]').describe(
          'Deal ids for deals to be unlinked from company',
        ),
      }),
    ),
  getCompaniesId: oc
    .route({
      method: 'GET',
      path: '/companies/{id}',
      tags: ['Companies'],
      summary: 'Get a company',
      description:
        'Retrieve the full details of a single company by its identifier, including its attributes, linked contacts, and linked deals. Returns a 404 error if the company does not exist, or a 403 error if the user lacks permission to view the company.',
      successDescription: 'Returns the Company',
    })
    .input(type({ id: type('string') }))
    .output(CompanySchema),
  deleteCompaniesId: oc
    .route({
      method: 'DELETE',
      path: '/companies/{id}',
      tags: ['Companies'],
      summary: 'Delete a company',
      description:
        'Permanently delete a company by its identifier. The requesting user must be the company owner or have manage permission on companies; otherwise, a 403 Forbidden error is returned.',
      successStatus: 204,
      successDescription: 'When company deleted',
    })
    .input(type({ id: type('string') })),
  patchCompaniesId: oc
    .route({
      method: 'PATCH',
      path: '/companies/{id}',
      tags: ['Companies'],
      summary: 'Update a company',
      description:
        "Update an existing company''s attributes, name, linked contacts, or linked deals. Note that passing `linkedContactsIds` or `linkedDealsIds` replaces the entire list of associations, so omitted IDs will be removed. The company name cannot be set to an empty string.",
      successDescription: 'Company updated successfully',
    })
    .input(
      type({
        id: type('string'),
        'attributes?': type({}).describe('Attributes for company update'),
        'countryCode?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Country code if phone_number is passed in attributes.'),
        'linkedContactsIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
          ),
        'linkedDealsIds?': type('string[]').describe(
          'Warning - Using PATCH on linkedDealsIds replaces the list of linked deals. Omitted IDs will be removed.',
        ),
        'name?': type('string').describe('Name of company'),
      }),
    )
    .output(CompanySchema),
  postCrmAttributes: oc
    .route({
      method: 'POST',
      path: '/crm/attributes',
      tags: ['Companies', 'Deals'],
      summary: 'Create a company/deal attribute',
      description:
        'Create a new custom attribute for companies or deals. The attribute label must be unique within the object type, cannot exceed 50 characters, and cannot use reserved names. For `single-select` or `multi-choice` attribute types, you must also provide the `optionsLabels` array.',
      successDescription: 'Created new attribute',
    })
    .input(
      type({
        attributeType: type(
          "'text' | 'user' | 'number' | 'single-select' | 'date' | 'boolean' | 'multi-choice'",
        ).describe('The type of attribute (must be one of the defined enums)'),
        'description?': type('string').describe('A description of the attribute'),
        label: type('string').describe(
          'The label for the attribute (max 50 characters, cannot be empty)',
        ),
        objectType: type("'companies' | 'deals'").describe(
          'The type of object the attribute belongs to. Must be either `companies` or `deals`.',
        ),
        'optionsLabels?': type('string[]').describe(
          'Options for multi-choice or single-select attributes',
        ),
      }),
    )
    .output(type({ id: type('string').describe('Unique ID of the created attribute') })),
  deleteCrmAttributesId: oc
    .route({
      method: 'DELETE',
      path: '/crm/attributes/{id}',
      tags: ['companies', 'deals'],
      summary: 'Delete an attribute',
      description:
        'Delete an existing custom attribute by its identifier. This permanently removes the attribute definition and cleans up all references to it across companies or deals. System-default and non-editable attributes cannot be deleted.',
      successStatus: 204,
      successDescription: 'Attribute deleted successfully',
    })
    .input(type({ id: type('string') })),
  patchCrmAttributesId: oc
    .route({
      method: 'PATCH',
      path: '/crm/attributes/{id}',
      tags: ['companies', 'deals'],
      summary: 'Update an attribute',
      description:
        "Update an existing custom attribute''s label or options. You can rename the attribute label or modify the available options for `single-select` and `multi-choice` attribute types. System-default attributes cannot be modified except for specific editable fields.",
      successStatus: 204,
      successDescription: 'Attribute updated successfully',
    })
    .input(
      type({
        id: type('string'),
        'label?': type('string').describe('Attribute display label'),
        'optionsLabels?': type(
          type({
            key: type('string').describe('Internal option identifier'),
            value: type('string').describe('Display label for the option'),
            '+': 'reject',
          }),
        )
          .array()
          .describe('Updated labels for selectable options'),
        'objectType?': type("'companies' | 'deals'").describe(
          'The type of object the attribute belongs to, it cannot be updated after creation',
        ),
      }),
    ),
  getCrmAttributesCompanies: oc
    .route({
      method: 'GET',
      path: '/crm/attributes/companies',
      tags: ['Companies'],
      summary: 'Get company attributes',
      description:
        'Retrieve the list of all attributes defined for companies, including both system-default and custom attributes. Each attribute includes its label, internal name, type, required status, and available options for select-type attributes.',
      successDescription: 'Returns list of company attributes',
    })
    .output(
      type(
        type({
          'internalName?': type('string').describe('Internal name of the attribute'),
          'attributeTypeName?': type('string').describe('Type of the attribute'),
          'label?': type('string').describe('Display label of the attribute'),
          'attributeOptions?': type(type({ 'key?': 'string', 'value?': 'string' }))
            .array()
            .describe('Options for single-select or multi-choice attributes'),
          'isRequired?': type('boolean').describe('Whether this attribute is required'),
          'isValueReadonly?': type('boolean').describe('Whether this attribute value is read-only'),
        }).describe('Company attribute details'),
      )
        .array()
        .describe('List of company attributes'),
    ),
  getCrmAttributesDeals: oc
    .route({
      method: 'GET',
      path: '/crm/attributes/deals',
      tags: ['Deals'],
      summary: 'Get deal attributes',
      description:
        'Retrieve the list of all attributes defined for deals, including both system-default and custom attributes. Each attribute includes its label, internal name, type, required status, and available options for select-type attributes.',
      successDescription: 'Returns list of deal attributes',
    })
    .output(
      type(
        type({
          'internalName?': type('string').describe('Internal name of the attribute'),
          'attributeTypeName?': type('string').describe('Type of the attribute'),
          'label?': type('string').describe('Display label of the attribute'),
          'attributeOptions?': type(type({ 'key?': 'string', 'value?': 'string' }))
            .array()
            .describe('Options for single-select or multi-choice attributes'),
          'isRequired?': type('boolean').describe('Whether this attribute is required'),
          'isValueReadonly?': type('boolean').describe('Whether this attribute value is read-only'),
        }).describe('Deal attribute details'),
      )
        .array()
        .describe('List of deal attributes'),
    ),
  getCrmDeals: oc
    .route({
      method: 'GET',
      path: '/crm/deals',
      tags: ['Deals'],
      summary: 'Get all deals',
      description:
        'Retrieve a paginated list of deals with optional filtering, sorting, and search capabilities. Results can be filtered by attributes such as deal name or owner, linked companies, linked contacts, or modification/creation timestamps. Default sort order is descending by creation date.',
      successDescription: 'Returns deals list with filters',
    })
    .input(
      type({
        'filters[attributes.deal_name]?': type('string'),
        'filters[attributes.deal_owner]?': type('string'),
        'filters[attributes.deal_stage]?': type('string'),
        'filters[attributes.pipeline]?': type('string'),
        'filters[linkedCompaniesIds]?': type('string'),
        'filters[linkedContactsIds]?': type('string'),
        'modifiedSince?': type('string'),
        'createdSince?': type('string'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
        'sortBy?': type('string'),
      }),
    )
    .output(
      type({ 'items?': type(DealSchema).array().describe('List of deals') }).describe(
        'List of Deals',
      ),
    ),
  postCrmDeals: oc
    .route({
      method: 'POST',
      path: '/crm/deals',
      tags: ['Deals'],
      summary: 'Create a deal',
      description:
        'Create a new deal in the CRM with the specified name, attributes, and optional associations to contacts and companies. You can assign the deal to a specific pipeline and stage by providing `pipeline` and `deal_stage` attribute IDs, which can be retrieved from the pipeline details endpoint.',
      successStatus: 201,
      successDescription: 'Created new Deal',
    })
    .input(
      type({
        'attributes?': type({}).describe(
          'Attributes for deal creation To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you want to create a deal on a specific pipeline and stage you can use the following attributes `pipeline` and `deal_stage`. Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
        ),
        'linkedCompaniesIds?': type('string[]').describe('Company ids to be linked with deal'),
        'linkedContactsIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Contact ids to be linked with deal'),
        name: type('string').describe('Name of deal'),
      }),
    )
    .output(type({ id: type('string').describe('Unique deal id') }).describe('Created deal id')),
  postCrmDealsImport: oc
    .route({
      method: 'POST',
      path: '/crm/deals/import',
      tags: ['Deals'],
      summary: 'Import deals(creation and updation)',
      description: 'Import deals from a CSV file with mapping options.',
      successDescription: 'Successfully imported deals',
    })
    .output(
      type({ 'processId?': type('number.integer').describe('The ID of the import process') }),
    ),
  patchCrmDealsLinkUnlinkId: oc
    .route({
      method: 'PATCH',
      path: '/crm/deals/link-unlink/{id}',
      tags: ['Deals'],
      summary: 'Link and Unlink a deal with contacts and companies',
      description:
        'Link or unlink contacts and companies with a specific deal in a single request. You can simultaneously link new contacts/companies and unlink existing ones by providing the respective ID arrays in the request body.',
      successStatus: 204,
      successDescription: 'Successfully linked/unlinked contacts/companies with the deal.',
    })
    .input(
      type({
        id: type('string'),
        'linkCompanyIds?': type('string[]').describe('Company ids to be linked with deal'),
        'linkContactIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Contact ids for contacts to be linked with deal'),
        'unlinkCompanyIds?': type('string[]').describe('Company ids to be unlinked from deal'),
        'unlinkContactIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Contact ids for contacts to be unlinked from deal'),
      }),
    ),
  getCrmDealsId: oc
    .route({
      method: 'GET',
      path: '/crm/deals/{id}',
      tags: ['Deals'],
      summary: 'Get a deal',
      description:
        'Retrieve the full details of a single deal by its identifier, including its attributes, pipeline stage, linked contacts, and linked companies. Returns a 404 error if the deal does not exist.',
      successDescription: 'Returns the deal by id',
    })
    .input(type({ id: type('string') }))
    .output(DealSchema),
  deleteCrmDealsId: oc
    .route({
      method: 'DELETE',
      path: '/crm/deals/{id}',
      tags: ['Deals'],
      summary: 'Delete a deal',
      description:
        'Permanently delete a deal by its identifier. The requesting user must be the deal owner or have manage permission on deals; otherwise, a 403 Forbidden error is returned.',
      successStatus: 204,
      successDescription: 'Returned when item deleted',
    })
    .input(type({ id: type('string') })),
  patchCrmDealsId: oc
    .route({
      method: 'PATCH',
      path: '/crm/deals/{id}',
      tags: ['Deals'],
      summary: 'Update a deal',
      description:
        "Update an existing deal''s attributes, name, linked contacts, or linked companies. Note that passing `linkedContactsIds` or `linkedCompaniesIds` replaces the entire list of associations, so omitted IDs will be removed. To move a deal to a different pipeline or stage, provide both the `pipeline` and `deal_stage` attribute IDs.",
      successStatus: 204,
      successDescription: 'Deal updated successfully',
    })
    .input(
      type({
        id: type('string'),
        'attributes?': type({}).describe(
          'Attributes for deal update To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you wish to update the pipeline of a deal you need to provide the `pipeline` and the `deal_stage` Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
        ),
        'linkedCompaniesIds?': type('string[]').describe(
          'Warning - Using PATCH on linkedCompaniesIds replaces the list of linked companies. Omitted IDs will be removed.',
        ),
        'linkedContactsIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
          ),
        'name?': type('string').describe('Name of deal'),
      }),
    ),
  getCrmFiles: oc
    .route({
      method: 'GET',
      path: '/crm/files',
      tags: ['Files'],
      summary: 'Get all files',
      description:
        'Retrieve a paginated list of CRM files with optional filtering by entity type, entity IDs, and date range. Results are sorted by creation date in descending order by default, with a default limit of 50 files per page.',
      successDescription: 'Returns files list with filters',
    })
    .input(
      type({
        'entity?': type("'companies' | 'deals' | 'contacts'"),
        'entityIds?': type('string'),
        'dateFrom?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dateTo?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(type(FileDataSchema).array().describe('List of files')),
  postCrmFiles: oc
    .route({
      method: 'POST',
      path: '/crm/files',
      tags: ['Files'],
      summary: 'Upload a file',
      description:
        'Upload a file and associate it with a contact, company, or deal. The file must be sent as multipart form data with a maximum size of 10 MB. You can optionally link the file to a specific entity by providing the corresponding entity ID.',
      successStatus: 201,
      successDescription: 'Returns the created File with additional details',
    })
    .output(FileDataSchema),
  getCrmFilesId: oc
    .route({
      method: 'GET',
      path: '/crm/files/{id}',
      tags: ['Files'],
      summary: 'Download a file',
      description:
        'Get a temporary download URL for a CRM file by its identifier. The returned URL is valid for 5 minutes only and provides direct access to the file content.',
      successDescription: 'Returns downloadable file link. Valid for next 5 minutes only.',
    })
    .input(type({ id: type('string') }))
    .output(
      type({
        'fileUrl?': type('string').describe('A unique link to download the requested file.'),
      }).describe('Downloadable file link'),
    ),
  deleteCrmFilesId: oc
    .route({
      method: 'DELETE',
      path: '/crm/files/{id}',
      tags: ['Files'],
      summary: 'Delete a file',
      description:
        'Permanently delete a CRM file by its identifier. This removes the file from storage and unlinks it from any associated contacts, companies, or deals.',
      successStatus: 204,
      successDescription: 'Returned when file is deleted.',
    })
    .input(type({ id: type('string') })),
  getCrmFilesIdData: oc
    .route({
      method: 'GET',
      path: '/crm/files/{id}/data',
      tags: ['Files'],
      summary: 'Get file details',
      description:
        'Retrieve the metadata and details of a specific CRM file by its identifier. This returns information such as the file name, size, type, creation date, and associated entities, but does not include the file content itself.',
      successDescription: 'Returned when file is found.',
    })
    .input(type({ id: type('string') }))
    .output(FileDataSchema),
  getCrmNotes: oc
    .route({
      method: 'GET',
      path: '/crm/notes',
      tags: ['Notes'],
      summary: 'Get all notes',
      description:
        'Retrieve a paginated list of CRM notes with optional filtering by entity type, entity IDs, and date range. Results are sorted by creation date in descending order by default, with a default limit of 50 notes per page.',
      successDescription: 'Returns notes list with filters',
    })
    .input(
      type({
        'entity?': type("'companies' | 'deals' | 'contacts'"),
        'entityIds?': type('string'),
        'dateFrom?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dateTo?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(type(NoteSchema).array().describe('List of notes')),
  postCrmNotes: oc
    .route({
      method: 'POST',
      path: '/crm/notes',
      tags: ['Notes'],
      summary: 'Create a note',
      description:
        'Create a new CRM note and optionally associate it with contacts, companies, or deals. The note text content is required, and you can link the note to multiple entities simultaneously during creation.',
      successDescription: 'Created new note',
    })
    .input(NoteDataSchema)
    .output(type({ 'id?': type('string').describe('Unique note Id') }).describe('Created Note ID')),
  getCrmNotesId: oc
    .route({
      method: 'GET',
      path: '/crm/notes/{id}',
      tags: ['Notes'],
      summary: 'Get a note',
      description:
        "Retrieve the full details of a single CRM note by its identifier. The response includes the note''s text content, creation date, author, and any associated contacts, companies, or deals.",
      successDescription: 'Returns the Note by id',
    })
    .input(type({ id: type('string') }))
    .output(NoteSchema),
  deleteCrmNotesId: oc
    .route({
      method: 'DELETE',
      path: '/crm/notes/{id}',
      tags: ['Notes'],
      summary: 'Delete a note',
      description:
        'Permanently delete a CRM note by its identifier. This removes the note and unlinks it from any associated contacts, companies, or deals.',
      successStatus: 204,
      successDescription: 'Returned when item deleted',
    })
    .input(type({ id: type('string') })),
  patchCrmNotesId: oc
    .route({
      method: 'PATCH',
      path: '/crm/notes/{id}',
      tags: ['Notes'],
      summary: 'Update a note',
      description:
        "Update an existing CRM note''s text content and its associations with contacts, companies, or deals. You can modify the note text, change the pinned status, or update the linked entities.",
      successStatus: 204,
      successDescription: 'Note updated successfully',
    })
    .input(
      type({
        id: type('string'),
        'companyIds?': type('string[]').describe('Company Ids linked to a note'),
        'contactIds?': type('number.integer[]').describe('Contact Ids linked to a note'),
        'dealIds?': type('string[]').describe('Deal Ids linked to a note'),
        text: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'Content of the note. Supports HTML for rich text formatting. Supported tags include: `<p>` (paragraph), `<b>` / `<strong>` (bold), `<i>` / `<em>` (italic), `<u>` (underline), `<br>` (line break), `<a href="...">` (labelled hyperlink). Example labelled link: `<a href="https://example.com">Link text</a>`.',
          ),
      }),
    ),
  getCrmPipelineDetails: oc
    .route({
      method: 'GET',
      path: '/crm/pipeline/details',
      tags: ['Deals'],
      summary: 'Get pipeline stages',
      description:
        'This endpoint is deprecated. Prefer /crm/pipeline/details/{pipelineID} instead.',
      deprecated: true,
      successDescription: 'Returns list of pipeline stages',
    })
    .output(PipelineSchema),
  getCrmPipelineDetailsAll: oc
    .route({
      method: 'GET',
      path: '/crm/pipeline/details/all',
      tags: ['Deals'],
      summary: 'Get all pipelines',
      description:
        "Retrieve the list of all deal pipelines configured for your account, including each pipeline''s stages and settings. If no pipelines have been configured yet, a default pipeline is automatically created and returned.",
      successDescription: 'Returns list of pipelines and their details',
    })
    .output(PipelinesSchema),
  getCrmPipelineDetailsPipelineID: oc
    .route({
      method: 'GET',
      path: '/crm/pipeline/details/{pipelineID}',
      tags: ['Deals'],
      summary: 'Get a pipeline',
      description:
        'Retrieve the details of a specific deal pipeline by its identifier, including its stages, stage ordering, and configuration. Use this endpoint to obtain the pipeline and stage IDs needed when creating or updating deals.',
      successDescription: 'Returns pipeline and its details',
    })
    .input(type({ pipelineID: type('string') }))
    .output(PipelinesSchema),
  getCrmTasks: oc
    .route({
      method: 'GET',
      path: '/crm/tasks',
      tags: ['Tasks'],
      summary: 'Get all tasks',
      description:
        'Retrieve a paginated list of CRM tasks with optional filtering by task type, status, date range, assignee, and linked entities (contacts, deals, companies). Results are sorted by creation date in descending order by default, with a default limit of 50 tasks per page.',
      successDescription: 'Returns task list with filters',
    })
    .input(
      type({
        'filter[type]?': type('string'),
        'filter[status]?': type("'done' | 'undone'"),
        'filter[date]?': type("'overdue' | 'today' | 'tomorrow' | 'week' | 'range'"),
        'filter[assignTo]?': type('string'),
        'filter[contacts]?': type('string'),
        'filter[deals]?': type('string'),
        'filter[companies]?': type('string'),
        'dateFrom?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dateTo?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
        'sortBy?': type('string'),
      }),
    )
    .output(
      type({ 'items?': type(TaskSchema).array().describe('List of tasks') }).describe(
        'List of tasks',
      ),
    ),
  postCrmTasks: oc
    .route({
      method: 'POST',
      path: '/crm/tasks',
      tags: ['Tasks'],
      summary: 'Create a task',
      description:
        'Create a new CRM task with the specified name, type, due date, and optional associations to contacts, companies, or deals. A task requires a name, task type ID, and due date at minimum. You can also set a duration, notes, a reminder, and assign the task to a specific user.',
      successStatus: 201,
      successDescription: 'Created new task',
    })
    .input(
      type({
        'assignToId?': type('string').describe(
          'To assign a task to a user you can use either the account email or ID.',
        ),
        'companiesIds?': type('string[]').describe(
          'Companies ids for companies a task is linked to',
        ),
        'contactsIds?': type('number.integer[]').describe(
          'Contact ids for contacts linked to this task',
        ),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Task due date and time'),
        'dealsIds?': type('string[]').describe('Deal ids for deals a task is linked to'),
        'done?': type('boolean').describe('Task marked as done'),
        'duration?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Duration of task in milliseconds [1 minute = 60000 ms]'),
        name: type('string').describe('Name of task'),
        'notes?': type('string').describe('Notes added to a task'),
        'reminder?': TaskReminderSchema,
        taskTypeId: type('string').describe('Id for type of task e.g Call / Email / Meeting etc.'),
      }),
    )
    .output(type({ id: type('string').describe('Unique task id') }).describe('Task Details')),
  getCrmTasksId: oc
    .route({
      method: 'GET',
      path: '/crm/tasks/{id}',
      tags: ['Tasks'],
      summary: 'Get a task',
      description:
        "Retrieve the full details of a single CRM task by its identifier. The response includes the task''s name, type, status, due date, duration, notes, assignee, reminder settings, and linked contacts, companies, or deals.",
      successDescription: 'Returns the Task by id',
    })
    .input(type({ id: type('string') }))
    .output(TaskSchema),
  deleteCrmTasksId: oc
    .route({
      method: 'DELETE',
      path: '/crm/tasks/{id}',
      tags: ['Tasks'],
      summary: 'Delete a task',
      description:
        'Permanently delete a CRM task by its identifier. This removes the task and cancels any associated reminders. The requesting user must be the task assignee or have manage permission on tasks.',
      successStatus: 204,
      successDescription: 'Returned when item deleted',
    })
    .input(type({ id: type('string') })),
  patchCrmTasksId: oc
    .route({
      method: 'PATCH',
      path: '/crm/tasks/{id}',
      tags: ['Tasks'],
      summary: 'Update a task',
      description:
        "Update an existing CRM task''s properties such as name, type, due date, status, duration, notes, assignee, reminder, or linked entities. Only the fields provided in the request body will be updated; omitted fields remain unchanged.",
      successStatus: 204,
      successDescription: 'Task updated successfully',
    })
    .input(
      type({
        id: type('string'),
        'assignToId?': type('string').describe(
          'To assign a task to a user you can use either the account email or ID.',
        ),
        'companiesIds?': type('string[]').describe(
          'Companies ids for companies a task is linked to',
        ),
        'contactsIds?': type('number.integer[]').describe(
          'Contact ids for contacts linked to this task',
        ),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Task date/time'),
        'dealsIds?': type('string[]').describe('Deal ids for deals a task is linked to'),
        'done?': type('boolean').describe('Task marked as done'),
        'duration?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Duration of task in milliseconds [1 minute = 60000 ms]'),
        'name?': type('string').describe('Name of task'),
        'notes?': type('string').describe('Notes added to a task'),
        'reminder?': TaskReminderSchema,
        'taskTypeId?': type('string').describe(
          'Id for type of task e.g Call / Email / Meeting etc.',
        ),
      }),
    ),
  getCrmTasktypes: oc
    .route({
      method: 'GET',
      path: '/crm/tasktypes',
      tags: ['Tasks'],
      summary: 'Get all task types',
      description:
        'Retrieve the list of all available task types, such as Email, Call, Meeting, Todo, Lunch, Deadline, and LinkedIn. If no task types exist yet, the default set is automatically created and returned. Use the task type ID when creating or updating tasks.',
      successDescription: 'Returns all the Task types',
    })
    .output(
      type(
        type({
          'id?': type('string').describe('Id of task type'),
          'title?': type('string').describe('Title of task type'),
        }),
      )
        .array()
        .describe('List of task types'),
    ),
  postWhatsappSendMessage: oc
    .route({
      method: 'POST',
      path: '/whatsapp/sendMessage',
      tags: ['Transactional WhatsApp'],
      summary: 'Send a WhatsApp message',
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating Whatsapp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>\nThis endpoint is used to send a WhatsApp message. <br/>(**The first message you send using the API must contain a Template ID. You must create a template on WhatsApp on the Brevo platform to fetch the Template ID.**)',
      successStatus: 201,
      successDescription: 'successfully created',
    })
    .input(
      type(
        type({
          contactNumbers: type(
            type('string').describe('WhatsApp Number with country code. Example, 85264318721'),
          )
            .array()
            .describe('List of phone numbers of the contacts'),
          'params?': type({}).describe(
            'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}.',
          ),
          senderNumber: type('string').describe(
            'WhatsApp Number with country code. Example, 85264318721',
          ),
          templateId: type('number.integer').describe('ID of the template to send'),
        }),
      ).or(
        type({
          contactNumbers: type(
            type('string').describe('WhatsApp Number with country code. Example, 85264318721'),
          )
            .array()
            .describe('List of phone numbers of the contacts'),
          senderNumber: type('string').describe(
            'WhatsApp Number with country code. Example, 85264318721',
          ),
          text: type('string').describe(
            'Text to be sent as message body (will be overridden if templateId is passed in the same request)',
          ),
        }),
      ),
    )
    .output(type({ messageId: type('string.uuid.v4').describe('messageId of sent message') })),
  getWhatsappStatisticsEvents: oc
    .route({
      method: 'GET',
      path: '/whatsapp/statistics/events',
      tags: ['Transactional WhatsApp'],
      summary: 'Get all your WhatsApp activity (unaggregated events)',
      description:
        'This endpoint will show the unaggregated statistics for WhatsApp activity (30 days by default if `startDate` and `endDate` or `days` is not passed. The date range can not exceed 90 days)',
      successDescription: 'WhatsApp events report',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startDate?': type('string'),
        'endDate?': type('string'),
        'days?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'contactNumber?': type('string'),
        'event?': type(
          "'sent' | 'delivered' | 'read' | 'error' | 'unsubscribe' | 'reply' | 'soft-bounce'",
        ),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(
      type({
        'events?': type(
          type({
            'body?': type('string').describe(
              'Text of the reply (will be there only in case of `reply` event with text)',
            ),
            contactNumber: type('string').describe(
              'WhatsApp Number with country code. Example, 85264318721',
            ),
            date: type('string').describe('UTC date-time on which the event has been generated'),
            event: type(
              "'sent' | 'delivered' | 'read' | 'error' | 'unsubscribe' | 'reply' | 'soft-bounce'",
            ).describe('Event which occurred'),
            'mediaUrl?': type('string.url').describe(
              'Url of the media reply (will be there only in case of `reply` event with media)',
            ),
            messageId: type('string').describe('Message ID which generated the event'),
            'reason?': type('string').describe(
              'Reason for the event (will be there in case of `error` and `soft-bounce` events)',
            ),
            senderNumber: type('string').describe(
              'WhatsApp Number with country code. Example, 85264318721',
            ),
          }),
        ).array(),
      }),
    ),
  getSmtpBlockedContacts: oc
    .route({
      method: 'GET',
      path: '/smtp/blockedContacts',
      tags: ['Transactional emails'],
      summary: 'Get the list of blocked or unsubscribed transactional contacts',
      description:
        'Retrieve a paginated list of transactional contacts that have been blocked or unsubscribed, along with the reason for blocking (e.g. hard bounce, admin blocked, spam complaint, or unsubscription via email/API/Marketing Automation). Both `startDate` and `endDate` must be provided together when filtering by date range, and neither date can be in the future. Results default to 50 per page (max 100) and are sorted in descending order of record creation unless overridden with the `sort` parameter.',
      successDescription: 'List of blocked or unsubscribed transactional contacts',
    })
    .input(
      type({
        'startDate?': type('string'),
        'endDate?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'senders?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(
      type({
        'contacts?': type(
          type({
            blockedAt: type('string').describe(
              'Date when the contact was blocked or unsubscribed on',
            ),
            email: type('string.email').describe(
              'Email address of the blocked or unsubscribed contact',
            ),
            reason: type({
              'code?': type(
                "'unsubscribedViaMA' | 'unsubscribedViaEmail' | 'adminBlocked' | 'unsubscribedViaApi' | 'hardBounce' | 'contactFlaggedAsSpam'",
              ).describe(
                'Reason code for blocking / unsubscribing (This code is safe for comparison)',
              ),
              'message?': type('string').describe(
                'Reason for blocking / unsubscribing (This string is not safe for comparison)',
              ),
            }).describe('Reason for blocking / unsubscribing'),
            senderEmail: type('string.email').describe(
              'Sender email address of the blocked or unsubscribed contact',
            ),
          }),
        ).array(),
        'count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Count of blocked or unsubscribed contact'),
      }),
    ),
  deleteSmtpBlockedContactsEmail: oc
    .route({
      method: 'DELETE',
      path: '/smtp/blockedContacts/{email}',
      tags: ['Transactional emails'],
      summary: 'Unblock or resubscribe a transactional contact',
      description:
        'Unblock or resubscribe a transactional contact by removing their email address from the blacklist. The email address must be URL-encoded in the path parameter and must be a valid email format. If the contact is not found in the blocklist, a 404 error is returned.',
      successStatus: 204,
      successDescription: 'Contact unblocked',
    })
    .input(type({ email: type('string') })),
  getSmtpBlockedDomains: oc
    .route({
      method: 'GET',
      path: '/smtp/blockedDomains',
      tags: ['Transactional emails'],
      summary: 'Get the list of blocked domains',
      description: 'Get the list of blocked domains',
      successDescription: 'List of blocked domains',
    })
    .output(
      type({
        domains: type(type('string').describe('name of blocked domain'))
          .array()
          .describe('List of all blocked domains'),
      }),
    ),
  postSmtpBlockedDomains: oc
    .route({
      method: 'POST',
      path: '/smtp/blockedDomains',
      tags: ['Transactional emails'],
      summary: 'Add a new domain to the list of blocked domains',
      description: 'Blocks a new domain in order to avoid messages being sent to the same',
      successStatus: 201,
      successDescription: 'Domain is successfully blocked',
    })
    .input(type({ domain: type('string').describe('name of the domain to be blocked') })),
  deleteSmtpBlockedDomainsDomain: oc
    .route({
      method: 'DELETE',
      path: '/smtp/blockedDomains/{domain}',
      tags: ['Transactional emails'],
      summary: 'Unblock an existing domain from the list of blocked domains',
      description: 'Unblocks an existing domain from the list of blocked domains',
      successStatus: 204,
      successDescription: 'Domain is successfully deleted from the list of blocked domains',
    })
    .input(type({ domain: type('string') })),
  postSmtpDeleteHardbounces: oc
    .route({
      method: 'POST',
      path: '/smtp/deleteHardbounces',
      tags: ['Transactional emails'],
      summary: 'Delete hardbounces',
      description: 'Delete hardbounces. To use carefully (e.g. in case of temporary ISP failures)',
      successDescription:
        'No matching hardbounces found for the given filters. The request was processed successfully but no records were deleted.',
    })
    .input(
      type({
        'contactEmail?': type('string.email').describe('Target a specific email address'),
        'endDate?': type('string').describe(
          'Ending date (YYYY-MM-DD) of the time period for deletion. The hardbounces until this date will be deleted. Must be greater than or equal to the startDate',
        ),
        'startDate?': type('string').describe(
          'Starting date (YYYY-MM-DD) of the time period for deletion. The hardbounces occurred after this date will be deleted. Must be less than or equal to the endDate',
        ),
      }),
    ),
  postSmtpEmail: oc
    .route({
      method: 'POST',
      path: '/smtp/email',
      tags: ['Transactional emails'],
      summary: 'Send a transactional email',
      description:
        "Send a transactional email to one or more recipients, either using inline HTML content or a pre-built template via `templateId`. You can schedule emails for future delivery using `scheduledAt` (UTC, up to 5-minute delay), send multiple personalized versions with `messageVersions` (max 2000 total recipients, 99 per version), and attach files via URL or base64-encoded content. A `sender` and `subject` are required when no `templateId` is provided; when a `templateId` is used, the template''s sender and subject are applied unless overridden.",
      successStatus: 201,
      successDescription: 'Transactional email sent successfully',
    })
    .input(
      type({
        'attachment?': type(
          type({
            'content?': type('string')
              .and(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
              .describe('Base64-encoded attachment data'),
            'name?': type('string').describe(
              'Attachment filename. Required when `content` is provided.\n',
            ),
            'url?': type('string.url').describe(
              'Absolute URL of the attachment. Local file paths are not supported.\n',
            ),
          }),
        )
          .array()
          .describe(
            'Array of attachment objects. Each attachment must include either an absolute URL (no local file paths) or base64-encoded content, along with the attachment filename. The `name` field is required when `content` is provided. Supported file extensions: xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub, eps, odt, mp3, m4a, m4v, wma, ogg, flac, wav, aif, aifc, aiff, mp4, mov, avi, mkv, mpeg, mpg, wmv, pkpass, xlsm. When `templateId` is specified: if the template uses the New Template Language format, both `url` and `content` attachment types are supported; if the template uses the Old Template Language format, the `attachment` parameter is ignored.\n',
          ),
        'batchId?': type('string').describe(
          'UUIDv4 identifier for the scheduled batch of transactional emails. If omitted, a valid UUIDv4 batch identifier is automatically generated.',
        ),
        'bcc?': type(
          type({
            'contactPixelTrackingConsent?': type('boolean').describe(
              'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
            ),
            email: type('string.email').describe('BCC recipient email address'),
            'name?': type('string').describe(
              'Display name of the BCC recipient. Maximum length is 70 characters.\n',
            ),
            'removeTrackingPixel?': type('boolean').describe(
              'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
            ),
          }),
        )
          .array()
          .describe(
            'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
          ),
        'cc?': type(
          type({
            'contactPixelTrackingConsent?': type('boolean').describe(
              'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
            ),
            email: type('string.email').describe('CC recipient email address'),
            'name?': type('string').describe(
              'Display name of the CC recipient. Maximum length is 70 characters.\n',
            ),
            'removeTrackingPixel?': type('boolean').describe(
              'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
            ),
          }),
        )
          .array()
          .describe(
            'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
          ),
        'headers?': type({ '[string]': 'unknown' }).describe(
          'Custom email headers (non-standard headers) to include in the email. The `sender.ip` header can be set to specify the IP address used for sending transactional emails (dedicated IP users only). Header names must use Title-Case-Format (words separated by hyphens with the first letter of each word capitalized). Headers not in this format are automatically converted. Standard email headers are not supported. Example: `{"sender.ip":"1.2.3.4", "X-Mailin-custom":"some_custom_value", "IdempotencyKey":"abc-123"}`\n',
        ),
        'htmlContent?': type('string').describe(
          'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
        ),
        'messageVersions?': type(
          type({
            'bcc?': type(
              type({
                'contactPixelTrackingConsent?': type('boolean').describe(
                  'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                ),
                email: type('string.email').describe('BCC recipient email address'),
                'name?': type('string').describe(
                  'Display name of the BCC recipient. Maximum length is 70 characters.\n',
                ),
                'removeTrackingPixel?': type('boolean').describe(
                  'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                ),
              }),
            )
              .array()
              .describe(
                'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
              ),
            'cc?': type(
              type({
                'contactPixelTrackingConsent?': type('boolean').describe(
                  'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                ),
                email: type('string.email').describe('CC recipient email address'),
                'name?': type('string').describe(
                  'Display name of the CC recipient. Maximum length is 70 characters.\n',
                ),
                'removeTrackingPixel?': type('boolean').describe(
                  'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                ),
              }),
            )
              .array()
              .describe(
                'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
              ),
            'htmlContent?': type('string').describe(
              'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
            ),
            'params?': type({ '[string]': 'unknown' }).describe(
              'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
            ),
            'replyTo?': type({
              email: type('string.email').describe('Email address in reply to'),
              'name?': type('string').describe(
                'Display name for the reply-to address. Maximum length is 70 characters.\n',
              ),
            }).describe(
              'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
            ),
            'subject?': type('string').describe('Email subject line for this message version\n'),
            'textContent?': type('string').describe(
              'Plain text body content of the email. Ignored when `templateId` is provided.\n',
            ),
            to: type(
              type({
                'contactPixelTrackingConsent?': type('boolean').describe(
                  'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                ),
                email: type('string.email').describe('Email address of the recipient'),
                'name?': type('string').describe(
                  'Display name of the recipient. Maximum length is 70 characters.\n',
                ),
                'removeTrackingPixel?': type('boolean').describe(
                  'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                ),
              }),
            )
              .array()
              .describe(
                'Array of recipient objects. Each object contains an email address and an optional display name.\n',
              ),
          }),
        )
          .array()
          .describe(
            'Array of message version objects for sending customized email variants. The `templateId` can be customized per version only if a global `templateId` is provided. The `htmlContent` and `textContent` can be customized per version only if at least one of these is present in the global parameters. Global parameters such as `to` (required), `bcc`, `cc`, `replyTo`, and `subject` can be customized per version. Maximum total recipients per API request is 2000. Maximum recipients per message version is 99. Individual `params` objects must not exceed 100 KB. Cumulative `params` across all versions must not exceed 1000 KB. See https://developers.brevo.com/docs/batch-send-transactional-emails for detailed usage instructions.\n',
          ),
        'params?': type({ '[string]': 'unknown' }).describe(
          'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
        ),
        'replyTo?': type({
          email: type('string.email').describe('Email address in reply to'),
          'name?': type('string').describe(
            'Display name for the reply-to address. Maximum length is 70 characters.\n',
          ),
        }).describe(
          'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
        ),
        'scheduledAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'UTC date-time when the email should be sent (format: YYYY-MM-DDTHH:mm:ss.SSSZ). Include timezone information in the date-time value. Scheduled emails may be delayed by up to 5 minutes.',
        ),
        'sender?': type({
          'email?': type('string.email').describe(
            'Sender email address. Required when `id` is not provided.',
          ),
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Sender identifier. Required when `email` is not provided. Use this field to select a sender with a specific IP pool (dedicated IP users only).',
            ),
          'name?': type('string').describe(
            'Display name of the sender. Maximum length is 70 characters. Only applicable when `email` is provided.\n',
          ),
        }).describe(
          'Sender information. Required when `templateId` is not provided. Specify either an email address (with optional name) or a sender ID. The `name` field is ignored when `id` is provided.\n',
        ),
        'subject?': type('string').describe(
          'Email subject line. Required when `templateId` is not provided.\n',
        ),
        'tags?': type('string[]').describe('Array of tags for categorizing and filtering emails'),
        'templateId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Template identifier'),
        'textContent?': type('string').describe(
          'Plain text body content of the email. Ignored when `templateId` is provided.\n',
        ),
        'to?': type(
          type({
            'contactPixelTrackingConsent?': type('boolean').describe(
              'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
            ),
            email: type('string.email').describe('Email address of the recipient'),
            'name?': type('string').describe(
              'Display name of the recipient. Maximum length is 70 characters.\n',
            ),
            'removeTrackingPixel?': type('boolean').describe(
              'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
            ),
          }),
        )
          .array()
          .describe(
            'Array of recipient objects. Each object contains an email address and an optional display name. Required when `messageVersions` is not provided. Ignored when `messageVersions` is provided. Example: `[{"name":"Jimmy", "email":"jimmy@example.com"}, {"name":"Joe", "email":"joe@example.com"}]`\n',
          ),
      }),
    )
    .output(
      type({
        'messageId?': type('string').describe('Message ID of the transactional email sent'),
        'messageIds?': type(
          type('string').describe('Message ID for each version of the transactional email sent'),
        ).array(),
      }),
    ),
  deleteSmtpEmailIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/smtp/email/{identifier}',
      tags: ['Transactional emails'],
      summary: 'Delete scheduled emails by batchId or messageId',
      description:
        'Delete scheduled batch of emails by batchId or single scheduled email by messageId',
      successStatus: 204,
      successDescription: 'Scheduled email(s) deleted',
    })
    .input(type({ identifier: type('string') })),
  getSmtpEmailStatusIdentifier: oc
    .route({
      method: 'GET',
      path: '/smtp/emailStatus/{identifier}',
      tags: ['Transactional emails'],
      summary: 'Fetch scheduled emails by batchId or messageId',
      description:
        'Fetch scheduled batch of emails by batchId or single scheduled email by messageId (Can retrieve data upto 30 days old)',
      successDescription: 'Scheduled email batches',
    })
    .input(
      type({
        identifier: type('string'),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'sort?': type("'asc' | 'desc'"),
        'status?': type("'processed' | 'inProgress' | 'queued'"),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type(
        type({
          'batches?': type(
            type({
              createdAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Datetime on which the batch was scheduled'),
              scheduledAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Datetime for which the batch was scheduled'),
              status: type("'inProgress' | 'queued' | 'processed' | 'error'").describe(
                'Current status of the scheduled batch',
              ),
            }),
          ).array(),
          'count?': type('number.integer').describe('Total number of batches'),
        }),
      ).or(
        type({
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Datetime on which the email was scheduled'),
          scheduledAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Datetime for which the email was scheduled'),
          status: type("'inProgress' | 'queued' | 'processed' | 'error'").describe(
            'Current status of the scheduled email',
          ),
        }),
      ),
    ),
  getSmtpEmails: oc
    .route({
      method: 'GET',
      path: '/smtp/emails',
      tags: ['Transactional emails'],
      summary: 'Get the list of transactional emails on the basis of allowed filters',
      description:
        'This endpoint will show the list of emails for past 30 days by default. To retrieve emails before that time, please pass startDate and endDate in query filters.',
      successDescription: 'List of transactional emails',
    })
    .input(
      type({
        'email?': type('string'),
        'templateId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'messageId?': type('string'),
        'startDate?': type('string'),
        'endDate?': type('string'),
        'sort?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Total number of transactional emails available on your account according to the passed filter',
          ),
        'transactionalEmails?': type(
          type({
            date: type('string').describe('Date on which transactional email was sent'),
            email: type('string.email').describe(
              'Email address to which transactional email has been sent',
            ),
            'from?': type('string.email').describe(
              'Email address of the sender from which the email was sent',
            ),
            messageId: type('string').describe('Message Id of the sent email'),
            subject: type('string').describe('Subject of the sent email'),
            'tags?': type('string[]').describe('Tags used for your email'),
            'templateId?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Id of the template'),
            uuid: type('string').describe('Unique id of the email sent to a particular contact'),
          }),
        ).array(),
      }),
    ),
  getSmtpEmailsUuid: oc
    .route({
      method: 'GET',
      path: '/smtp/emails/{uuid}',
      tags: ['Transactional emails'],
      summary: 'Get the personalized content of a sent transactional email',
      description:
        '<Note title="How to get uuid">You can get the uuid using either of the following methods:\nSend a GET request to https://api.brevo.com/v3/smtp/emails and pass the message_id in the url. Use your api-key to authenticate the request and you will get your uuid as a response.\nThe uuid can also be fetched from the transactional logs page in your Brevo account, from the address URL.</Note>',
      successDescription: 'Transactional email content',
    })
    .input(type({ uuid: type('string') }))
    .output(
      type({
        'attachmentCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Count of the attachments that were sent in the email'),
        'body?': type('string').describe(
          'Actual content of the transactional email that has been sent',
        ),
        date: type('string').describe('Date on which transactional email was sent'),
        email: type('string.email').describe(
          'Email address to which transactional email has been sent',
        ),
        events: type(
          type({
            name: type('string').describe('Name of the event that occurred on the sent email'),
            time: type('string').describe('Time at which the event occurred'),
          }),
        )
          .array()
          .describe('Series of events which occurred on the transactional email'),
        subject: type('string').describe('Subject of the sent email'),
        'templateId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the template'),
      }),
    ),
  deleteSmtpLogIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/smtp/log/{identifier}',
      tags: ['Transactional emails'],
      summary: 'Delete an SMTP transactional log',
      description:
        'Delete SMTP transactional log entries identified by a message ID (enclosed in angle brackets with an @ sign) or a valid email address. Optionally narrow the deletion to a specific date range using `from_date` and `to_date` query parameters (YYYY-MM-DD format). The operation also removes any associated stored email preview content.',
      successStatus: 204,
      successDescription: 'Transactional Logs deleted',
    })
    .input(
      type({
        identifier: type('string'),
        'from_date?': type('string'),
        'to_date?': type('string'),
      }),
    ),
  getSmtpStatisticsAggregatedReport: oc
    .route({
      method: 'GET',
      path: '/smtp/statistics/aggregatedReport',
      tags: ['Transactional emails'],
      summary: 'Get your transactional email activity aggregated over a period of time',
      description:
        'This endpoint will show the aggregated stats for past 90 days by default if `startDate` and `endDate` OR `days` is not passed. The date range can not exceed 90 days',
      successDescription: 'Aggregated report informations',
    })
    .input(
      type({
        'startDate?': type('string'),
        'endDate?': type('string'),
        'days?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 90n || ctx.mustBe('at most 90')),
        'tag?': type('string'),
      }),
    )
    .output(
      type({
        'blocked?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of blocked contact emails for the timeframe'),
        'clicks?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of clicks for the timeframe'),
        'delivered?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of delivered emails for the timeframe'),
        'hardBounces?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of hardbounces for the timeframe'),
        'invalid?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of invalid emails for the timeframe'),
        'opens?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of openings for the timeframe'),
        'range?': type('string').describe('Time frame of the report'),
        'requests?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of requests for the timeframe'),
        'softBounces?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of softbounces for the timeframe'),
        'spamReports?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of complaint (spam report) for the timeframe'),
        'uniqueClicks?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of unique clicks for the timeframe'),
        'uniqueOpens?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of unique openings for the timeframe'),
        'unsubscribed?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of unsubscribed emails for the timeframe'),
      }),
    ),
  getSmtpStatisticsEvents: oc
    .route({
      method: 'GET',
      path: '/smtp/statistics/events',
      tags: ['Transactional emails'],
      summary: 'Get all your transactional email activity (unaggregated events)',
      description:
        'This endpoint will show the aggregated stats for past 30 days by default if `startDate` and `endDate` OR `days` is not passed. The date range can not exceed 90 days',
      successDescription: 'Email events report informations',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startDate?': type('string'),
        'endDate?': type('string'),
        'days?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 90n || ctx.mustBe('at most 90')),
        'email?': type('string.email'),
        'event?': type(
          "'bounces' | 'hardBounces' | 'softBounces' | 'delivered' | 'spam' | 'requests' | 'opened' | 'clicks' | 'invalid' | 'deferred' | 'blocked' | 'unsubscribed' | 'error' | 'loadedByProxy'",
        ),
        'tags?': type('string'),
        'messageId?': type('string'),
        'templateId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(
      type({
        'events?': type(
          type({
            date: type('string').describe('UTC date-time on which the event has been generated'),
            email: type('string.email').describe('Email address which generates the event'),
            event: type(
              "'bounces' | 'hardBounces' | 'softBounces' | 'delivered' | 'spam' | 'requests' | 'opened' | 'clicks' | 'invalid' | 'deferred' | 'blocked' | 'unsubscribed' | 'error' | 'loadedByProxy'",
            ).describe('Event which occurred'),
            'from?': type('string.email').describe('Sender email from which the emails are sent'),
            'ip?': type('string').describe(
              'IP from which the user has opened the email or clicked on the link (only available if the event is opened or clicks)',
            ),
            'link?': type('string').describe(
              'The link which is sent to the user (only available if the event is requests or opened or clicks)',
            ),
            messageId: type('string').describe('Message ID which generated the event'),
            'reason?': type('string').describe(
              'Reason of bounce (only available if the event is hardbounce or softbounce)',
            ),
            'subject?': type('string').describe('Subject of the event'),
            'tag?': type('string').describe('Tag of the email which generated the event'),
            'templateId?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the template (only available if the email is template based)'),
          }),
        ).array(),
      }),
    ),
  getSmtpStatisticsReports: oc
    .route({
      method: 'GET',
      path: '/smtp/statistics/reports',
      tags: ['Transactional emails'],
      summary: 'Get your transactional email activity aggregated per day',
      description:
        'This endpoint will show the aggregated stats per day for the past 10 days by default if `startDate` and `endDate` OR `days` is not passed. The date range can not exceed 30 days.',
      successDescription: 'Aggregated report informations',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 30n || ctx.mustBe('at most 30')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startDate?': type('string'),
        'endDate?': type('string'),
        'days?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 30n || ctx.mustBe('at most 30')),
        'tag?': type('string'),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(
      type({
        'reports?': type(
          type({
            blocked: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of blocked emails for the date'),
            clicks: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of clicks for the date'),
            date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date of the statistics'),
            delivered: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of delivered emails for the date'),
            hardBounces: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of hardbounces for the date'),
            invalid: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of invalid emails for the date'),
            opens: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of openings for the date'),
            requests: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of requests for the date'),
            softBounces: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of softbounces for the date'),
            spamReports: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of complaints (spam reports) for the date'),
            uniqueClicks: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of unique clicks for the date'),
            uniqueOpens: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of unique openings for the date'),
            unsubscribed: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of unsubscribed emails for the date'),
          }),
        ).array(),
      }),
    ),
  postSmtpTemplatePreview: oc
    .route({
      method: 'POST',
      path: '/smtp/template/preview',
      tags: ['Transactional emails'],
      summary: 'Generate the rendered preview of transactional template',
      description:
        "Generate a fully rendered preview of a transactional email template by resolving dynamic variables. Provide either an `email` address (to populate variables from the contact''s attributes) or a `params` object with key-value pairs for manual substitution; at least one of these is required alongside the mandatory `templateId`. The response includes the rendered HTML, subject, sender details, preview text, and any feed names used in the template.",
      successDescription: "successfully fetched template's preview fields",
    })
    .input(type('unknown | unknown'))
    .output(
      type({
        'fromEmail?': type('string').describe('Sender email address'),
        'fromName?': type('string').describe('Sender Name'),
        'html?': type('string').describe('Html content of the template'),
        'previewText?': type('string').describe('Preview text of the template'),
        'subject?': type('string').describe('subject of the template'),
        'usedFeedNames?': type(type('string').describe('feeds alias used in the template')).array(),
      }),
    ),
  getSmtpTemplates: oc
    .route({
      method: 'GET',
      path: '/smtp/templates',
      tags: ['Transactional emails'],
      summary: 'Get the list of email templates',
      description:
        'Retrieve a paginated list of all transactional email templates (including automation templates) with their details such as name, subject, sender, status, HTML content, and timestamps. Results default to 50 per page (max 1000) and are sorted in descending creation order unless overridden. You can filter by active/inactive status using `templateStatus` and by editor type using `editorType` (currently only `richTextEditor` is supported).',
      successDescription: 'transactional email templates informations',
    })
    .input(
      type({
        'templateStatus?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
        'editorType?': type("'richTextEditor'"),
      }),
    )
    .output(
      type({
        'count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Count of transactional email templates'),
        'templates?': type(GetSmtpTemplateOverviewSchema).array(),
      }),
    ),
  postSmtpTemplates: oc
    .route({
      method: 'POST',
      path: '/smtp/templates',
      tags: ['Transactional emails'],
      summary: 'Create an email template',
      description:
        'Create a new transactional email template with the specified sender, subject, and content. The `sender`, `subject`, and `templateName` fields are required. Template content can be provided via `htmlContent` (minimum 10 characters) or `htmlUrl`; at least one must be supplied. Templates are created as inactive by default unless `isActive` is explicitly set to `true`.',
      successStatus: 201,
      successDescription: 'successfully created',
    })
    .input(
      type({
        'attachmentUrl?': type('string.url').describe(
          "Absolute url of the attachment (**no local file**). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
        ),
        'htmlContent?': type('string').describe(
          'Body of the message (HTML version). The field must have more than 10 characters. **REQUIRED if htmlUrl is empty**\n',
        ),
        'htmlUrl?': type('string.url').describe(
          'Url which contents the body of the email message. REQUIRED if htmlContent is empty',
        ),
        'isActive?': type('boolean').describe(
          'Status of template. isActive = true means template is active and isActive = false means template is inactive',
        ),
        'replyTo?': type('string.email').describe(
          'Email on which campaign recipients will be able to reply to',
        ),
        sender: type({
          'email?': type('string.email').describe('Email of the sender'),
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
            ),
          'name?': type('string').describe(
            'Name of the sender. **If not passed, will be set to default**\n',
          ),
        }).describe(
          'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
        ),
        subject: type('string').describe('Subject of the template'),
        'tag?': type('string').describe('Tag of the template'),
        templateName: type('string').describe('Name of the template'),
        'toField?': type('string').describe(
          'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
        ),
      }),
    )
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the object created'),
      }),
    ),
  getSmtpTemplatesTemplateId: oc
    .route({
      method: 'GET',
      path: '/smtp/templates/{templateId}',
      tags: ['Transactional emails'],
      summary: 'Returns the template information',
      description:
        'Retrieve the full details of a specific transactional email template by its numeric ID or custom template identifier string. The response includes the template name, subject, sender information, HTML content, active status, creation and modification timestamps, reply-to address, tag, and a `doiTemplate` flag indicating whether the template is a double opt-in template (detected by the presence of optin-related tags or variables in the content).',
      successDescription: 'Email template informations',
    })
    .input(
      type({
        templateId: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(GetSmtpTemplateOverviewSchema),
  putSmtpTemplatesTemplateId: oc
    .route({
      method: 'PUT',
      path: '/smtp/templates/{templateId}',
      tags: ['Transactional emails'],
      summary: 'Update an email template',
      description:
        'Update an existing transactional email template by its numeric ID or custom template identifier string. All fields in the request body are optional; only the provided fields will be updated. You can update the template name, subject, sender, reply-to address, HTML content (via `htmlContent` or `htmlUrl`), active status, tag, attachment URL, and the personalized `toField`. Only one of sender email or sender ID should be provided per request.',
      successStatus: 204,
      successDescription: 'transactional email template updated',
    })
    .input(
      type({
        templateId: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'attachmentUrl?': type('string.url').describe(
          'Absolute url of the attachment (**no local file**). Extensions allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
        ),
        'htmlContent?': type('string').describe(
          '**Required if htmlUrl is empty**. If the template is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that template. Body of the message (HTML must have more than 10 characters)\n',
        ),
        'htmlUrl?': type('string.url').describe(
          '**Required if htmlContent is empty**. URL to the body of the email (HTML)\n',
        ),
        'isActive?': type('boolean').describe(
          'Status of the template. isActive = false means template is inactive, isActive = true means template is active',
        ),
        'replyTo?': type('string.email').describe(
          'Email on which campaign recipients will be able to reply to',
        ),
        'sender?': type({
          'email?': type('string.email').describe('Email of the sender'),
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
            ),
          'name?': type('string').describe('Name of the sender'),
        }).describe(
          'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
        ),
        'subject?': type('string').describe('Subject of the email'),
        'tag?': type('string').describe('Tag of the template'),
        'templateName?': type('string').describe('Name of the template'),
        'toField?': type('string').describe(
          'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
        ),
      }),
    ),
  deleteSmtpTemplatesTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/smtp/templates/{templateId}',
      tags: ['Transactional emails'],
      summary: 'Delete an inactive email template',
      description:
        'Permanently delete a transactional email template by its numeric ID. Only inactive templates can be deleted; attempting to delete an active template returns a 405 error. To deactivate a template before deletion, use `PUT /smtp/templates/{templateId}` with `isActive` set to `false`. Deletion also removes associated newsletter template data and triggers asynchronous cleanup of shared assets.',
      successStatus: 204,
      successDescription: 'Inactive transactional email template has been deleted',
    })
    .input(
      type({
        templateId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  postSmtpTemplatesTemplateIdSendTest: oc
    .route({
      method: 'POST',
      path: '/smtp/templates/{templateId}/sendTest',
      tags: ['Transactional emails'],
      summary: 'Send a template to your test list',
      description:
        'Send a test email of the specified transactional template to one or more recipients. Provide an array of email addresses in the `emailTo` field; if left empty, the test mail is sent to your entire test list. You can send a maximum of 50 test emails per day, and all provided email addresses must be valid.',
      successStatus: 204,
      successDescription: 'Test email has been sent successfully to all recipients',
    })
    .input(
      type({
        templateId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'emailTo?': type(type('string.email').describe('Email addres of the recipient'))
          .array()
          .describe(
            'List of the email addresses of the recipients whom you wish to send the test mail. _If left empty, the test mail will be sent to your entire test list. You can not send more than 50 test emails per day_.\n',
          ),
      }),
    ),
  postTransactionalSMSSend: oc
    .route({
      method: 'POST',
      path: '/transactionalSMS/send',
      tags: ['Transactional SMS'],
      summary: 'Send SMS message asynchronously to a mobile number',
      description:
        '<Note>If the user includes stop code in the Transactional SMS, then it will be switched to Marketing SMS automatically and it will be interpreted as a Marketing SMS. To send Transactional SMS as Transactional, it is important not to use stop code.\nNote: For adding a stop code, client has to add reply STOP to [STOP_CODE] and the [STOP_CODE] will be replaced with the number.</Note>\n<Note title="For end users in France">Transactional SMS can be sent at any time without time restrictions. However, if a message is categorized as Marketing, it must adhere to specific time restrictions. Messages sent outside of these restricted hours will experience delays and will be processed during allowable times. Specifically, Marketing SMS cannot be processed between 10pm and 8am, on Sundays, and on French public holidays.</Note>',
      successStatus: 201,
      successDescription: 'SMS has been sent successfully to the recipient',
    })
    .input(SendTransacSmsSchema)
    .output(
      type({
        messageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  postTransactionalSMSSms: oc
    .route({
      method: 'POST',
      path: '/transactionalSMS/sms',
      tags: ['Transactional SMS'],
      summary: 'Send SMS message to a mobile number',
      description:
        'Send a transactional SMS message to a single mobile number. The `sender`, `recipient`, and either `content` or `templateId` fields are required. The sender name is limited to 11 alphanumeric characters or 15 numeric characters, and the recipient must be a valid international phone number (6-15 digits, optional leading +). Tags can be a string or an array of up to 10 strings. The SMS type defaults to `transactional` but can be set to `marketing`; if the content includes a stop code, it is automatically treated as marketing. Returns the message ID, SMS count, credits used, and remaining credits.',
      successStatus: 201,
      successDescription: 'SMS has been sent successfully to the recipient',
    })
    .input(SendTransacSmsSchema)
    .output(
      type({
        messageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        reference: 'string',
        'remainingCredits?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Remaining SMS credits of the user'),
        'smsCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe("Count of SMS's to send multiple text messages"),
        'usedCredits?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('SMS credits used per text message'),
      }),
    ),
  getTransactionalSMSStatisticsAggregatedReport: oc
    .route({
      method: 'GET',
      path: '/transactionalSMS/statistics/aggregatedReport',
      tags: ['Transactional SMS'],
      summary: 'Get your SMS activity aggregated over a period of time',
      description:
        'Retrieve an aggregated report of your transactional SMS activity over a specified time period, including counts for requests, delivered, hard bounces, soft bounces, blocked, unsubscribed, replied, accepted, rejected, and skipped messages. Filter by date range using `startDate` and `endDate` (both required together, YYYY-MM-DD format) or by a number of past `days` (not compatible with date range). You can further narrow results by `tag`. If no date filter is provided, the report covers all available data and returns the auto-detected date range.',
      successDescription: 'Aggregated SMS report informations',
    })
    .input(
      type({
        'startDate?': type('string'),
        'endDate?': type('string'),
        'days?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tag?': type('string'),
      }),
    )
    .output(
      type({
        'accepted?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of accepted SMS for the timeframe'),
        'blocked?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of blocked contact for the timeframe'),
        'delivered?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of delivered SMS for the timeframe'),
        'hardBounces?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of hardbounces for the timeframe'),
        'range?': type('string').describe('Time frame of the report'),
        'rejected?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of rejected SMS for the timeframe'),
        'replied?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of answered SMS for the timeframe'),
        'requests?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of requests for the timeframe'),
        'skipped?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of skipped SMS for the timeframe'),
        'softBounces?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of softbounces for the timeframe'),
        'unsubscribed?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of unsubscription for the timeframe'),
      }),
    ),
  getTransactionalSMSStatisticsEvents: oc
    .route({
      method: 'GET',
      path: '/transactionalSMS/statistics/events',
      tags: ['Transactional SMS'],
      summary: 'Get all your SMS activity (unaggregated events)',
      description:
        'Retrieve a paginated list of individual SMS event records (unaggregated), including event type, phone number, message ID, timestamp, tag, and reason or reply content where applicable. Results default to 50 per page (max 100) and are sorted in descending order unless overridden. Filter by date range (`startDate`/`endDate`), past `days` (not compatible with date range), specific `event` type (e.g. delivered, bounces, replies), `phoneNumber`, or `tags`. Bounce events include the failure reason, and reply events include the reply content.',
      successDescription: 'Sms events report informations',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'startDate?': type('string'),
        'endDate?': type('string'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'days?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'phoneNumber?': type('string'),
        'event?': type(
          "'bounces' | 'hardBounces' | 'softBounces' | 'delivered' | 'sent' | 'accepted' | 'unsubscription' | 'replies' | 'blocked' | 'rejected' | 'skipped'",
        ),
        'tags?': type('string'),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(
      type({
        'events?': type(
          type({
            'date?': type('string').describe('UTC date-time on which the event has been generated'),
            'event?': type(
              "'bounces' | 'hardBounces' | 'softBounces' | 'delivered' | 'sent' | 'accepted' | 'unsubscription' | 'replies' | 'blocked' | 'rejected' | 'skipped'",
            ).describe('Event which occurred'),
            'messageId?': type('string').describe('Message ID which generated the event'),
            'phoneNumber?': type('string').describe('Phone number which has generated the event'),
            'reason?': type('string').describe(
              'Reason of bounce (only available if the event is hardbounce or softbounce)',
            ),
            'reply?': 'string',
            'tag?': type('string').describe('Tag of the SMS which generated the event'),
          }),
        ).array(),
      }),
    ),
  getTransactionalSMSStatisticsReports: oc
    .route({
      method: 'GET',
      path: '/transactionalSMS/statistics/reports',
      tags: ['Transactional SMS'],
      summary: 'Get your SMS activity aggregated per day',
      description:
        'Retrieve a day-by-day breakdown of your transactional SMS activity, with each entry containing the date and counts for requests, delivered, hard bounces, soft bounces, blocked, unsubscribed, replied, accepted, rejected, and skipped messages. Filter by date range using `startDate` and `endDate` (both required together, YYYY-MM-DD format), by a number of past `days` (not compatible with date range), or by `tag`. Results are sorted in descending order by default unless overridden with the `sort` parameter.',
      successDescription: 'Aggregated SMS report informations',
    })
    .input(
      type({
        'startDate?': type('string'),
        'endDate?': type('string'),
        'days?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tag?': type('string'),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(
      type({
        'reports?': type(
          type({
            'accepted?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of accepted SMS for the date'),
            'blocked?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of blocked contact for the date'),
            'date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date for which statistics are retrieved'),
            'delivered?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of delivered SMS for the date'),
            'hardBounces?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of hardbounces for the date'),
            'rejected?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of rejected SMS for the date'),
            'replied?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of answered SMS for the date'),
            'requests?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of requests for the date'),
            'skipped?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of skipped SMS for the date'),
            'softBounces?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of softbounces for the date'),
            'unsubscribed?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of unsubscription for the date'),
          }),
        ).array(),
      }),
    ),
  getTransactionalSMSTemplates: oc
    .route({
      method: 'GET',
      path: '/transactionalSMS/templates',
      tags: ['SMS Templates'],
      summary: 'Return all your created SMS templates',
      successDescription: 'transactional sms templates informations',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': type("'asc' | 'desc'"),
      }),
    )
    .output(
      type({
        'count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Count of transactional sms templates'),
        'templates?': type(
          type({
            'id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the template'),
            'name?': type('string').describe('Name of the template'),
            'short_url_enabled?': type('boolean').describe('URL shortening is enabled'),
            'message?': type('string').describe('message content for the sms'),
            'compliance?': type({
              'compliance_toggle?': type('boolean').describe('US compliance is enabled.'),
              'organisation_prefix?': type('string').describe(
                'A recognizable prefix will ensure your audience knows who you are. Recommended by the U.S. carriers.',
              ),
              'stop_keyword?': type('string').describe(
                'Instructions to unsubscribe from future communications. Must include STOP keyword.',
              ),
            }).describe('Manage US compliance'),
            'encryption?': type('boolean').describe('Enable Unicode encryption.'),
            'unicode_sms?': type('boolean').describe('Support unicode characters in the sms.'),
            'media_file?': type('string').describe('file name of the media.'),
            'media_file_size?': type('string').describe('file size in bytes.'),
            'media_url?': type('string').describe('URL of the image.'),
            'createdAt?': type('string').describe(
              'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
            ),
            'updatedAt?': type('string').describe(
              'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
            ),
          }),
        ).array(),
      }),
    ),
}

import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.intersection(
        z.intersection(
          z.object({
            organization_id: z
              .string()
              .meta({
                description: 'Unique identifier for the organization',
                examples: ['5fa2b8c123456789abcdef01'],
              }),
            user_id: z
              .int()
              .meta({ description: 'Unique identifier for the user', examples: [1234567] }),
            enterprise: z
              .boolean()
              .meta({
                description: 'Indicates if the account has enterprise features',
                examples: [false],
              }),
            companyName: z
              .string()
              .meta({ description: 'Name of the company', examples: ['Acme Marketing Corp'] }),
            email: z
              .email()
              .meta({ description: 'Login Email', examples: ['michael.davis@example.com'] }),
            firstName: z.string().meta({ description: 'First Name', examples: ['Michael'] }),
            lastName: z.string().meta({ description: 'Last Name', examples: ['Davis'] }),
          }),
          z.object({
            address: z
              .object({
                city: z.string().meta({ description: 'City information', examples: ['New York'] }),
                country: z
                  .string()
                  .meta({ description: 'Country information', examples: ['United States'] }),
                street: z
                  .string()
                  .meta({ description: 'Street information', examples: ['456 Business Ave'] }),
                zipCode: z
                  .string()
                  .meta({ description: 'Zip Code information', examples: ['10001'] }),
              })
              .meta({ description: 'Address informations' })
              .exactOptional(),
          }),
        ),
        z.object({
          marketingAutomation: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Status of Marketing Automation Plateform activation\nfor your account (true=enabled, false=disabled)',
                  examples: [false],
                }),
              key: z
                .string()
                .meta({
                  description: 'Marketing Automation Tracker ID',
                  examples: ['ma8k2x9v4h7p3d6f1c5e8b2a'],
                })
                .exactOptional(),
            })
            .exactOptional(),
          plan: z
            .array(
              z.object({
                credits: z
                  .float32()
                  .meta({ description: 'Remaining credits of the user', examples: [250] }),
                creditsType: z
                  .literal('sendLimit')
                  .meta({
                    description:
                      'This is the type of the credit, "Send Limit" is one\nof the possible types of credit of a user. "Send\nLimit" implies the total number of emails you can\nsend to the subscribers in your account.',
                    examples: ['sendLimit'],
                  }),
                endDate: z
                  .string()
                  .meta({
                    description:
                      'Date of the period from which the plan will end\n(Unix timestamp format)',
                    examples: ['1753826567'],
                  })
                  .exactOptional(),
                startDate: z
                  .string()
                  .meta({
                    description:
                      'Date of the period from which the plan will start\n(Unix timestamp format)',
                    examples: ['1751234567'],
                  })
                  .exactOptional(),
                type: z
                  .enum(['payAsYouGo', 'free', 'subscription', 'sms'])
                  .meta({
                    description: 'Displays the plan type of the user',
                    examples: ['subscription'],
                  }),
              }),
            )
            .meta({ description: 'Information about your plans and credits' }),
          planVerticals: z
            .array(
              z.object({
                planCategory: z
                  .enum(['Marketing', 'Chat', 'CRM'])
                  .meta({ description: 'Category of the plan', examples: ['Marketing'] }),
                planType: z
                  .string()
                  .meta({ description: 'Type of plan within the category', examples: ['free'] }),
                name: z.string().meta({ description: 'Name of the plan', examples: ['Free'] }),
                status: z
                  .enum(['active', 'inactive'])
                  .meta({ description: 'Current status of the plan', examples: ['active'] }),
                startDate: z
                  .string()
                  .meta({
                    description: 'Plan start date (Unix timestamp)',
                    examples: ['1751234567'],
                  })
                  .exactOptional(),
                endDate: z
                  .string()
                  .meta({ description: 'Plan end date (Unix timestamp)', examples: ['1753826567'] })
                  .exactOptional(),
                users: z
                  .object({
                    purchasedSeats: z
                      .string()
                      .meta({ description: 'Number of purchased user seats', examples: ['1'] }),
                    usedSeats: z
                      .string()
                      .meta({ description: 'Number of used user seats', examples: ['1'] }),
                  })
                  .meta({ description: 'User seat information for the plan' })
                  .exactOptional(),
                credits: z
                  .string()
                  .meta({
                    description:
                      'Credits allocated for this plan category (optional, may not be present for all plan categories)',
                    examples: ['250'],
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Detailed information about different plan categories' })
            .exactOptional(),
          relay: z
            .object({
              data: z
                .object({
                  port: z.int().meta({ description: 'Port used for SMTP Relay', examples: [587] }),
                  relay: z
                    .string()
                    .meta({
                      description: 'URL of the SMTP Relay',
                      examples: ['smtp-relay.brevo.com'],
                    }),
                  userName: z
                    .email()
                    .meta({
                      description: 'Email to use as login on transactional platform',
                      examples: ['michael.davis@example.com'],
                    }),
                })
                .meta({ description: 'Data regarding the transactional email account' }),
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Status of your transactional email Account\n(true=Enabled, false=Disabled)',
                  examples: [true],
                }),
            })
            .meta({ description: 'Information about your transactional email account' }),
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
      z.object({
        groupName: z
          .string()
          .meta({ description: 'The name of the group of sub-accounts', examples: ['My group'] }),
        subAccountIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Pass the list of sub-account Ids to be included in the group',
            examples: [[234322, 325553, 893432]],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ id: z.string().exactOptional() })),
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
      z.object({
        groupId: z.string(),
        subAccountIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({ description: 'List of sub-account ids', examples: [[423432, 234323, 87678]] }),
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
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        group: z
          .object({
            createdAt: z.string().meta({ description: 'Group creation date' }).exactOptional(),
            groupName: z.string().meta({ description: 'Name of the group' }).exactOptional(),
            id: z.string().meta({ description: 'Group id' }).exactOptional(),
          })
          .exactOptional(),
        'sub-accounts': z
          .array(
            z.object({
              companyName: z
                .string()
                .meta({ description: 'Name of the sub-account organzation' })
                .exactOptional(),
              createdAt: z
                .string()
                .meta({ description: 'Creation date of the sub-account organzation' })
                .exactOptional(),
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Id of the sub-account organzation' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        users: z
          .array(
            z.object({
              email: z.string().meta({ description: 'Email address of the user' }).exactOptional(),
              firstName: z.string().meta({ description: 'First name of the user' }).exactOptional(),
              lastName: z.string().meta({ description: 'Last name of the user' }).exactOptional(),
            }),
          )
          .exactOptional(),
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
      z.object({
        id: z.string(),
        groupName: z
          .string()
          .meta({ description: 'The name of the group of sub-accounts', examples: ['My group'] })
          .exactOptional(),
        subAccountIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Pass the list of sub-account Ids to be included in the group',
            examples: [[234322, 325553, 893432]],
          })
          .exactOptional(),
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
    .input(z.object({ id: z.string() })),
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
      z.array(
        z.object({
          groupName: z
            .string()
            .meta({ description: 'The name of the group of sub-accounts' })
            .exactOptional(),
          id: z.string().meta({ description: 'Unique id of the group' }).exactOptional(),
        }),
      ),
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
      z.object({
        type: z.string().exactOptional(),
        offset: z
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
      }),
    )
    .output(
      z.object({
        users: z
          .array(
            z.object({
              email: z
                .string()
                .meta({
                  description: 'Email address of the user.',
                  examples: ['master-user@company.com'],
                }),
              feature_access: z
                .object({
                  analytics: z
                    .array(
                      z
                        .string()
                        .meta({
                          examples: [
                            ['download_data', 'create_alerts', 'my_looks', 'explore_create'],
                          ],
                        }),
                    )
                    .meta({ description: 'Analytics dashboard accessibility' })
                    .exactOptional(),
                  api_keys: z
                    .array(z.string().meta({ examples: ['all / none'] }))
                    .meta({ description: 'Api keys accessiblity.' })
                    .exactOptional(),
                  apps_management: z
                    .array(z.string().meta({ examples: ['all / none'] }))
                    .meta({ description: 'Apps management accessiblity | Not available in\nENTv2' })
                    .exactOptional(),
                  create_sub_organizations: z
                    .array(z.string().meta({ examples: ['all / none'] }))
                    .meta({
                      description:
                        'Authorization to create sub-organization in the\nadmin account. If the user creating the\nsub-organization, belongs to a group, the user must\nchoose a group at the sub-organization creation.',
                    })
                    .exactOptional(),
                  manage_sub_organizations: z
                    .array(z.string().meta({ examples: ['all / none'] }))
                    .meta({
                      description:
                        'Authorization to manage and access sub-organizations\nin the admin account.',
                    })
                    .exactOptional(),
                  my_plan: z
                    .array(z.string().meta({ examples: ['all / none'] }))
                    .meta({ description: 'My plan accessiblity.' })
                    .exactOptional(),
                  sub_organization_groups: z
                    .array(z.string().meta({ examples: [['create', 'edit_delete']] }))
                    .meta({
                      description: 'Group creation, modification or deletion\naccessibility',
                    })
                    .exactOptional(),
                  user_management: z
                    .array(z.string().meta({ examples: ['all / none'] }))
                    .meta({ description: 'User management accessiblity.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Feature accessiblity given to the user. (Required only\nif status is active)',
                }),
              groups: z
                .object({
                  id: z
                    .string()
                    .meta({ description: 'group id', examples: ['a5c4f22c08d9ed37ef1ca342'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'group name', examples: ['My group'] })
                    .exactOptional(),
                })
                .meta({ description: 'Admin user groups list' }),
              is_owner: z
                .string()
                .meta({
                  description: 'Flag for indicating is user owner of the organization.',
                  examples: [false],
                }),
              status: z
                .string()
                .meta({ description: 'Status of the invited user.', examples: ['active'] }),
            }),
          )
          .meta({ description: 'Get invited users list' })
          .exactOptional(),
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
      z.array(
        z.object({
          domain: z.string().exactOptional(),
          ip: z.string().exactOptional(),
          transactional: z.boolean().exactOptional(),
        }),
      ),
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
      z.object({
        billingInfo: z
          .object({
            address: z
              .object({
                countryCode: z.string().meta({ description: 'Country code' }).exactOptional(),
                locality: z.string().meta({ description: 'Locality' }).exactOptional(),
                postalCode: z.string().meta({ description: 'Postal code' }).exactOptional(),
                stateCode: z.string().meta({ description: 'State code' }).exactOptional(),
                streetAddress: z.string().meta({ description: 'Street address' }).exactOptional(),
              })
              .meta({ description: 'Billing address of master account' })
              .exactOptional(),
            companyName: z
              .string()
              .meta({ description: 'Company name of master account' })
              .exactOptional(),
            email: z
              .string()
              .meta({ description: 'Billing email id of master account' })
              .exactOptional(),
            name: z
              .object({
                familyName: z
                  .string()
                  .meta({ description: 'Last name for billing' })
                  .exactOptional(),
                givenName: z
                  .string()
                  .meta({ description: 'First name for billing' })
                  .exactOptional(),
              })
              .meta({ description: 'Billing name of master account holder' })
              .exactOptional(),
          })
          .meta({ description: 'Billing details of the master account organization' })
          .exactOptional(),
        companyName: z
          .string()
          .meta({ description: 'Company name of master account organization' })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({ description: 'Currency code of the master account organization' })
          .exactOptional(),
        email: z.string().meta({ description: 'Email id of master account' }).exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unique identifier of the master account organization' })
          .exactOptional(),
        planInfo: z
          .object({
            currencyCode: z.string().meta({ description: 'Plan currency' }).exactOptional(),
            features: z
              .array(
                z.object({
                  name: z.string().meta({ description: 'Name of the feature' }).exactOptional(),
                  quantity: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Quantity provided in the plan' })
                    .exactOptional(),
                  quantityWithOverages: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'Quantity with overages provided in the plan (only\napplicable on ENTv2)',
                    })
                    .exactOptional(),
                  remaining: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Quantity remaining in the plan' })
                    .exactOptional(),
                  unitValue: z
                    .string()
                    .meta({ description: 'Unit value of the feature' })
                    .exactOptional(),
                  used: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Quantity consumed by master' })
                    .exactOptional(),
                  usedOverages: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'Quantity consumed by sub-organizations over the\nadmin plan limit (only applicable on ENTv2)',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'List of provided features in the plan' })
              .exactOptional(),
            nextBillingAt: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Timestamp of next billing date' })
              .exactOptional(),
            planPeriod: z
              .enum(['month', 'year'])
              .meta({ description: 'Plan period type' })
              .exactOptional(),
            price: z.number().meta({ description: 'Plan amount' }).exactOptional(),
            subAccounts: z.int().meta({ description: 'Number of sub-accounts' }).exactOptional(),
          })
          .meta({ description: 'Plan details' })
          .exactOptional(),
        timezone: z
          .string()
          .meta({ description: 'Timezone of the master account organization' })
          .exactOptional(),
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
    .input(
      z.object({
        email: z
          .string()
          .meta({
            description: 'User email of admin account',
            examples: ['vipin+ent-user@brevo.com'],
          }),
      }),
    )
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
      z.object({
        offset: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.object({
        count: z.int().meta({ description: 'Total number of subaccounts' }).exactOptional(),
        subAccounts: z
          .array(
            z.object({
              active: z.boolean().meta({ description: 'Whether the sub-account is active or not' }),
              companyName: z.string().meta({ description: 'Name of the sub-account company' }),
              createdAt: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Timestamp when the sub-account was created' }),
              groups: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'Group identifier' }).exactOptional(),
                    name: z.string().meta({ description: 'Name of the group' }).exactOptional(),
                  }),
                )
                .meta({ description: 'Group details' }),
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'id of the sub-account' }),
            }),
          )
          .exactOptional(),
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
      z
        .object({
          companyName: z.string().meta({ description: 'Set the name of the sub-account company' }),
          email: z.string().meta({ description: 'Email address for the organization' }),
          groupIds: z
            .array(z.string())
            .meta({ description: 'Set the group(s) for the sub-account' })
            .exactOptional(),
          language: z
            .enum(['en', 'fr', 'it', 'es', 'pt', 'de'])
            .meta({ description: 'Set the language of the sub-account' })
            .exactOptional(),
          timezone: z
            .string()
            .meta({ description: 'Set the timezone of the sub-account' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              companyName: 'Test Sub-account',
              email: 'test-sub@example.com',
              groupIds: ['5f8f8c3b5f56a02d4433b3a7', '5f8f8c3b5f56a02d4433b3a8'],
              language: 'fr',
              timezone: 'Europe/Paris',
            },
          ],
        }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the sub-account created', examples: [5] }),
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
      z.object({
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Pass the list of sub-account Ids to be associated with the IP\naddress',
            examples: [[234322, 325553, 893432]],
          }),
        ip: z.string().meta({ description: 'IP address', examples: ['103.11.32.88'] }),
      }),
    )
    .output(z.object({})),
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
      z.object({
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Pass the list of sub-account Ids to be dissociated from the IP\naddress',
            examples: [[234322, 325553, 893432]],
          }),
        ip: z.string().meta({ description: 'IP address', examples: ['103.11.32.88'] }),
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
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the sub-account organization', examples: [3232323] }),
        name: z.string().meta({ description: 'Name of the API key', examples: ['My Api Key'] }),
      }),
    )
    .output(
      z.object({
        key: z
          .string()
          .meta({ description: 'API key', examples: ['xkeysib-21881axxxxxcc92e04-mIrexxxx7z'] }),
        status: z
          .string()
          .meta({ description: 'Status of the API operation.', examples: ['success'] }),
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
      z.object({
        email: z
          .string()
          .meta({
            description: 'User email of sub-account organization',
            examples: ['vipin+subaccount@brevo.com'],
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the sub-account organization', examples: [3232323] }),
        target: z
          .enum([
            'automation',
            'email_campaign',
            'contacts',
            'landing_pages',
            'email_transactional',
            'senders',
            'sms_campaign',
            'sms_transactional',
          ])
          .meta({
            description:
              '**Set target after login success** * **automation** - Redirect\nto Automation after login * **email_campaign** - Redirect to\nEmail Campaign after login * **contacts** - Redirect to Contacts\nafter login * **landing_pages** - Redirect to Landing Pages\nafter login * **email_transactional** - Redirect to Email\nTransactional after login * **senders** - Redirect to Senders\nafter login * **sms_campaign** - Redirect to Sms Campaign after\nlogin * **sms_transactional** - Redirect to Sms Transactional\nafter login',
            examples: ['contacts'],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'Set the full target URL after login success. The user will land\ndirectly on this target URL after login',
            examples: ['https://app.brevo.com/senders/domain/list'],
          })
          .exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(
      z.object({
        companyName: z.string().meta({ description: 'Sub-account company name' }).exactOptional(),
        email: z
          .string()
          .meta({ description: 'Email id of the sub-account organization' })
          .exactOptional(),
        groups: z
          .array(
            z.object({
              id: z.string().meta({ description: 'Group id' }).exactOptional(),
              name: z.string().meta({ description: 'Name of the group' }).exactOptional(),
            }),
          )
          .meta({ description: 'List of groups associated with the sub-account' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the sub-account user' }).exactOptional(),
        planInfo: z
          .object({
            credits: z
              .object({
                emails: z
                  .object({
                    quantity: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Quantity of email messaging limits provided' })
                      .exactOptional(),
                    remaining: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Available email messaging limits for use' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Email credits remaining on the sub-account' })
                  .exactOptional(),
                externalFeeds: z
                  .object({
                    quantity: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Quantity of externalFeeds messaging limits\nprovided' })
                      .exactOptional(),
                    remaining: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Available externalFeeds messaging limits for use' })
                      .exactOptional(),
                  })
                  .meta({ description: 'externalFeeds credits remaining on the sub-account' })
                  .exactOptional(),
                sms: z
                  .object({
                    quantity: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Quantity of SMS messaging limits provided' })
                      .exactOptional(),
                    remaining: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Available SMS messaging limits for use' })
                      .exactOptional(),
                  })
                  .meta({ description: 'SMS credits remaining on the sub-account' })
                  .exactOptional(),
                whatsapp: z
                  .object({
                    quantity: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Quantity of whatsapp messaging limits provided' })
                      .exactOptional(),
                    remaining: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Available whatsapp messaging limits for use' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Whatsapp credits remaining on the sub-account' })
                  .exactOptional(),
                wpSubscribers: z
                  .object({
                    quantity: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Quantity of Push sending limits provided' })
                      .exactOptional(),
                    remaining: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Available Push sending limits for use' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Push credits remaining on the sub-account' })
                  .exactOptional(),
              })
              .meta({ description: 'Credits quota and remaining credits on the sub-account' })
              .exactOptional(),
            features: z
              .object({
                inbox: z
                  .object({
                    quantity: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Quantity of inbox provided' })
                      .exactOptional(),
                    remaining: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Available inboxes for use' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Inbox details / Not applicable on ENTv2' })
                  .exactOptional(),
                landingPage: z
                  .object({
                    quantity: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Quantity of landing pages provided' })
                      .exactOptional(),
                    remaining: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Available landing pages for use' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Landing page details / Not applicable on ENTv2' })
                  .exactOptional(),
                salesUsers: z
                  .object({
                    quantity: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Quantity of sales users provided' })
                      .exactOptional(),
                    remaining: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Available sales users for use' })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Sales and service users to use phone, sales and\nconversations',
                  })
                  .exactOptional(),
                users: z
                  .object({
                    quantity: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Quantity of marketing users provided' })
                      .exactOptional(),
                    remaining: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Available marketing users for use' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Marketing users to manage the marketing channels' })
                  .exactOptional(),
              })
              .meta({ description: 'Features available on the sub-account' })
              .exactOptional(),
            planType: z.string().meta({ description: 'type of the plan' }).exactOptional(),
          })
          .meta({ description: 'Sub-account plan details' })
          .exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        analytics: z
          .boolean()
          .meta({
            description:
              "Set this field to enable or disable Analytics on the\nsub-account. Requires the master account's plan to include\nAnalytics; otherwise the call returns a 400 error.",
          })
          .exactOptional(),
        automation: z
          .boolean()
          .meta({
            description: 'Set this field to enable or disable Automation on the\nsub-account',
          })
          .exactOptional(),
        conversations: z
          .boolean()
          .meta({
            description: 'Set this field to enable or disable Conversations on the\nsub-account',
          })
          .exactOptional(),
        crm: z
          .boolean()
          .meta({ description: 'Set this field to enable or disable Sales CRM on the sub-account' })
          .exactOptional(),
        'email-campaigns': z
          .boolean()
          .meta({
            description: 'Set this field to enable or disable Email Campaigns on the\nsub-account',
          })
          .exactOptional(),
        'facebook-ads': z
          .boolean()
          .meta({
            description: 'Set this field to enable or disable Facebook ads on the\nsub-account',
          })
          .exactOptional(),
        inbox: z
          .boolean()
          .meta({
            description:
              'Set this field to enable or disable Inbox on the sub-account /\nNot applicable on ENTv2',
          })
          .exactOptional(),
        'landing-pages': z
          .boolean()
          .meta({
            description: 'Set this field to enable or disable Landing pages on the\nsub-account',
          })
          .exactOptional(),
        meetings: z
          .boolean()
          .meta({ description: 'Set this field to enable or disable Meetings on the sub-account' })
          .exactOptional(),
        'sms-campaigns': z
          .boolean()
          .meta({
            description: 'Set this field to enable or disable SMS Marketing on the\nsub-account',
          })
          .exactOptional(),
        'transactional-emails': z
          .boolean()
          .meta({
            description:
              'Set this field to enable or disable Transactional Email on the\nsub-account',
          })
          .exactOptional(),
        'transactional-sms': z
          .boolean()
          .meta({
            description:
              'Set this field to enable or disable Transactional SMS on the\nsub-account',
          })
          .exactOptional(),
        'web-push': z
          .boolean()
          .meta({ description: 'Set this field to enable or disable Web Push on the sub-account' })
          .exactOptional(),
        whatsapp: z
          .boolean()
          .meta({
            description:
              'Set this field to enable or disable Whatsapp campaigns on the\nsub-account',
          })
          .exactOptional(),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        credits: z
          .object({
            email: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
              })
              .exactOptional(),
            externalFeeds: z
              .number()
              .meta({
                description:
                  'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
              })
              .exactOptional(),
            sms: z
              .float32()
              .meta({
                description:
                  'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
              })
              .exactOptional(),
            whatsapp: z
              .float32()
              .meta({
                description:
                  'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
              })
              .exactOptional(),
            wpSubscribers: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
              })
              .exactOptional(),
          })
          .meta({ description: 'Credit details to update' })
          .exactOptional(),
        features: z
          .object({
            inbox: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Number of inboxes / Not required on ENTv2' })
              .exactOptional(),
            landingPage: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Number of landing pages' })
              .exactOptional(),
            salesUsers: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Number of sales and service users | only available in ENT-V2' })
              .exactOptional(),
            users: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Number of multi-users' })
              .exactOptional(),
          })
          .meta({ description: 'Features details to update' })
          .exactOptional(),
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
      z
        .object({
          credits: z
            .object({
              email: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                })
                .exactOptional(),
              externalFeeds: z
                .number()
                .meta({
                  description:
                    'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                })
                .exactOptional(),
              sms: z
                .float32()
                .meta({
                  description:
                    'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                })
                .exactOptional(),
              whatsapp: z
                .float32()
                .meta({
                  description:
                    'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                })
                .exactOptional(),
              wpSubscribers: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                })
                .exactOptional(),
            })
            .meta({ description: 'Credit details to update' })
            .exactOptional(),
          features: z
            .object({
              landingPage: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of landing pages' })
                .exactOptional(),
              salesUsers: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'Number of sales and service users | only available in ENT-V2',
                })
                .exactOptional(),
              users: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of multi-users' })
                .exactOptional(),
            })
            .meta({ description: 'Features details to update' })
            .exactOptional(),
          subAccountIds: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
            )
            .meta({ description: 'List of sub-account ids' })
            .exactOptional(),
        })
        .meta({
          description: 'Details of the plan to be changed',
          examples: [
            {
              credits: {
                email: 5000,
                externalFeeds: 1,
                sms: 2000,
                whatsapp: 100,
                wpSubscribers: -1,
              },
              features: { landingPage: 20, salesUsers: 6, users: 15 },
              subAccountIds: [4534345, 987893, 876785],
            },
          ],
        }),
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
      z.object({
        all_features_access: z
          .union([z.literal(true), z.literal(false)])
          .meta({ description: 'All access to the features', examples: [true] }),
        email: z
          .email()
          .meta({
            description: 'Email address for the organization',
            examples: ['inviteuser@example.com'],
          }),
        groupIds: z
          .array(z.string().meta({ description: 'Group Id' }))
          .meta({
            description: 'Ids of Group',
            examples: [['2baxxxxxxxxxxxxxxxxxxxxxcaa', '65axxxxxxxxxxxxxxxxxxxxxc5a']],
          })
          .exactOptional(),
        privileges: z.array(
          z
            .object({
              feature: z
                .enum([
                  'my_plan',
                  'api',
                  'user_management',
                  'app_management',
                  'sub_organization_groups',
                  'create_sub_organizations',
                  'manage_sub_organizations',
                  'analytics',
                  'security',
                ])
                .meta({ description: 'Feature name', examples: ['user_management'] })
                .exactOptional(),
              permissions: z
                .array(
                  z
                    .enum([
                      'all',
                      'none',
                      'create',
                      'edit_delete',
                      'download_data',
                      'create_alerts',
                    ])
                    .meta({
                      examples: [
                        "'all', 'none', 'create', 'edit_delete', 'download_data', 'create_alerts'",
                      ],
                    }),
                )
                .meta({ description: 'Permissions for a given feature' })
                .exactOptional(),
            })
            .meta({
              description: 'Privileges given to the user',
              examples: [
                [
                  { feature: 'my_plan', permissions: ['all'] },
                  { feature: 'api', permissions: ['none'] },
                  { feature: 'user_management', permissions: ['all'] },
                  { feature: 'app_management', permissions: ['all'] },
                  { feature: 'sub_organization_groups', permissions: ['create', 'edit_delete'] },
                  { feature: 'create_sub_organizations', permissions: ['all'] },
                  { feature: 'manage_sub_organizations', permissions: ['all'] },
                  {
                    feature: 'analytics',
                    permissions: ['download_data', 'create_alerts', 'my_looks', 'explore_create'],
                  },
                  { feature: 'security', permissions: ['all'] },
                ],
              ],
            }),
        ),
      }),
    )
    .output(z.object({ id: z.string().exactOptional() })),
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
    .input(z.object({ action: z.enum(['resend', 'cancel']), email: z.string() }))
    .output(
      z.object({
        message: z.string().meta({ description: 'Action success message' }).exactOptional(),
      }),
    ),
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
    .input(z.object({ email: z.string() })),
  getCorporateUserEmailPermissions: oc
    .route({
      method: 'GET',
      path: '/corporate/user/{email}/permissions',
      tags: ['Master account'],
      summary: 'Check admin user permissions',
      description: 'This endpoint will provide the list of admin user permissions',
      successDescription: "List of user's permissions",
    })
    .input(z.object({ email: z.string() }))
    .output(
      z
        .object({
          email: z
            .string()
            .meta({
              description: 'Email address of the user.',
              examples: ['invitedUser@company.com'],
            }),
          feature_access: z
            .object({
              analytics: z
                .array(
                  z
                    .string()
                    .meta({
                      description: 'Permission details',
                      examples: [['create_alerts', 'download_data', 'my_looks', 'explore_create']],
                    }),
                )
                .meta({ description: 'Permission on analytics' })
                .exactOptional(),
              api_keys: z
                .array(z.string().meta({ description: 'Permission details', examples: ['all'] }))
                .meta({ description: 'Permission on api keys' })
                .exactOptional(),
              apps_management: z
                .array(z.string().meta({ description: 'Permission details', examples: ['all'] }))
                .meta({ description: 'Permission on apps management' })
                .exactOptional(),
              create_sub_organizations: z
                .array(z.string().meta({ description: 'Permission details', examples: ['all'] }))
                .meta({ description: 'Permission on create sub-accounts' })
                .exactOptional(),
              manage_sub_organizations: z
                .array(z.string().meta({ description: 'Permission details', examples: ['all'] }))
                .meta({ description: 'Permission on manage sub-accounts' })
                .exactOptional(),
              my_plan: z
                .array(z.string().meta({ description: 'Permission details', examples: ['all'] }))
                .meta({ description: 'Permission on my plan' })
                .exactOptional(),
              sub_organization_groups: z
                .array(
                  z
                    .string()
                    .meta({
                      description: 'Permission details',
                      examples: [['create', 'edit_delete']],
                    }),
                )
                .meta({ description: 'Permission on groups' })
                .exactOptional(),
              user_management: z
                .array(z.string().meta({ description: 'Permission details', examples: ['none'] }))
                .meta({ description: 'Permission on user management' })
                .exactOptional(),
            })
            .meta({ description: 'Granular feature permissions given to the user.' }),
          groups: z.array(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'group identifier', examples: ['6cbcxxxxxxxxxxxxxxxx457a'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Group name', examples: ['Staff'] })
                  .exactOptional(),
              })
              .meta({ description: 'Groups details' }),
          ),
          status: z
            .string()
            .meta({ description: 'Status of the invited user.', examples: ['active / pending'] }),
        })
        .meta({ description: 'Check admin user permissions' }),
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
      z.object({
        email: z.string(),
        all_features_access: z
          .union([z.literal(true), z.literal(false)])
          .meta({ description: 'All access to the features', examples: [true] }),
        privileges: z.array(
          z
            .object({
              feature: z
                .enum([
                  'user_management',
                  'api',
                  'my_plan',
                  'apps_management',
                  'analytics',
                  'sub_organization_groups',
                  'create_sub_organizations',
                  'manage_sub_organizations',
                  'security',
                ])
                .meta({ description: 'feature name', examples: ['user_management'] })
                .exactOptional(),
              permissions: z
                .array(
                  z.enum([
                    'all',
                    'none',
                    'create',
                    'edit_delete',
                    'create_alerts',
                    'download_data',
                    'my_looks',
                    'explore_create',
                  ]),
                )
                .meta({ description: 'Permission for the feature', examples: [['all']] })
                .exactOptional(),
            })
            .meta({ description: 'Permission on features' }),
        ),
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
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        email: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(10n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    )
    .output(
      z.object({
        logs: z
          .array(
            z.object({
              action: z
                .string()
                .meta({
                  description: 'Type of activity in the account.',
                  examples: ['login-success'],
                }),
              date: z
                .string()
                .meta({ description: 'Time of the activity.', examples: ['2023-03-27T16:30:00Z'] }),
              user_agent: z
                .string()
                .meta({
                  description: 'Browser details of the user who performed the activity.',
                  examples: ['Mozilla/5.0 (iPad; U; CPU OS 3_2_1 like Mac OS X; en-us)'],
                }),
              user_email: z
                .string()
                .meta({
                  description: 'Email address of the user who performed activity in the\naccount.',
                  examples: ['test@mycompany.com'],
                }),
              user_ip: z
                .string()
                .meta({
                  description: 'IP address of the user who performed activity in the\naccount.',
                  examples: ['192.158.1.38'],
                }),
            }),
          )
          .meta({ description: 'Get user activity logs' })
          .exactOptional(),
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
      z.object({
        users: z
          .array(
            z.object({
              email: z
                .string()
                .meta({
                  description: 'Email address of the user.',
                  examples: ['pendingInvitedUser@company.com'],
                }),
              feature_access: z
                .object({
                  conversations: z
                    .string()
                    .meta({
                      description: 'Conversations features accessiblity.',
                      examples: ['none'],
                    })
                    .exactOptional(),
                  crm: z
                    .string()
                    .meta({ description: 'CRM features accessiblity.', examples: ['full'] })
                    .exactOptional(),
                  marketing: z
                    .string()
                    .meta({ description: 'Marketing features accessiblity.', examples: ['custom'] })
                    .exactOptional(),
                })
                .meta({ description: 'Feature accessiblity given to the user.' }),
              is_owner: z
                .string()
                .meta({
                  description: 'Flag for indicating is user owner of the organization.',
                  examples: [true],
                }),
              status: z
                .string()
                .meta({ description: 'Status of the invited user.', examples: ['active'] }),
            }),
          )
          .meta({ description: 'Get invited users list' })
          .exactOptional(),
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
    .input(z.object({ email: z.string() }))
    .output(
      z.object({
        credit_notes: z
          .array(z.string().meta({ examples: ['TEST-123'] }))
          .meta({ description: 'Credit note' })
          .exactOptional(),
        status: z.string().meta({ description: 'Status of the API operation.', examples: ['OK'] }),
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
      z.object({
        invoice_id: z.string().meta({ description: 'Invoice id' }).exactOptional(),
        status: z.string().meta({ description: 'Status of the API operation.', examples: ['OK'] }),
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
    .input(z.object({ action: z.enum(['resend', 'cancel']), email: z.string() }))
    .output(
      z.object({
        credit_notes: z
          .array(z.string().meta({ examples: ['TEST-123'] }))
          .meta({ description: 'Credit note' })
          .exactOptional(),
        status: z.string().meta({ description: 'Status of the API operation.', examples: ['OK'] }),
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
      z.object({
        credit_notes: z
          .array(z.string().meta({ examples: ['TEST-123'] }))
          .meta({ description: 'Credit note' })
          .exactOptional(),
        invoice_id: z.string().meta({ description: 'Invoice id' }).exactOptional(),
        status: z.string().meta({ description: 'Status of the API operation.', examples: ['OK'] }),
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
    .input(z.object({ email: z.string() }))
    .output(
      z
        .object({
          email: z
            .string()
            .meta({
              description: 'Email address of the user.',
              examples: ['invitedUser@company.com'],
            }),
          privileges: z
            .array(
              z.object({
                feature: z.string().meta({ examples: ['Email campaign'] }),
                permissions: z.array(z.string().meta({ examples: ['Create / edit / delete'] })),
              }),
            )
            .meta({ description: 'Granular feature permissions given to the user.' }),
          status: z
            .string()
            .meta({ description: 'Status of the invited user.', examples: ['active'] }),
        })
        .meta({ description: 'Check user permission' }),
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(50n)).default(10n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Total number of processes available on your account',
            examples: [198],
          }),
        processes: z
          .array(
            z.object({
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Unique identifier of the process', examples: [217] }),
              name: z
                .enum([
                  'IMPORTUSER',
                  'SEARCH_EXPORT_USERS',
                  'TRANS-CALC',
                  'TRANS-GLOBAL-CALC',
                  'CAMPAIGN_PROCESSING',
                  'LIST_EXPORT',
                  'CONTACT_EXPORT',
                ])
                .meta({ description: 'Name/type of the process', examples: ['IMPORTUSER'] }),
              status: z
                .enum(['queued', 'processing', 'completed', 'failed', 'cancelled'])
                .meta({ description: 'Current status of the process', examples: ['completed'] }),
              info: z
                .object({
                  import: z
                    .object({
                      invalid_emails: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'URL to CSV file containing invalid email addresses, or null if none',
                        })
                        .exactOptional(),
                      duplicate_contact_id: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'URL to CSV file containing duplicate contact IDs, or null if none',
                        })
                        .exactOptional(),
                      duplicate_ext_id: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'URL to CSV file containing duplicate external IDs, or null if none',
                        })
                        .exactOptional(),
                      duplicate_email_id: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'URL to CSV file containing duplicate email IDs, or null if none',
                        })
                        .exactOptional(),
                      duplicate_phone_id: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'URL to CSV file containing duplicate phone numbers, or null if none',
                        })
                        .exactOptional(),
                      duplicate_whatsapp_id: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                        })
                        .exactOptional(),
                      duplicate_landline_number_id: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'URL to CSV file containing duplicate landline numbers, or null if none',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Import process details with URLs to CSV reports' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
                })
                .exactOptional(),
              export_url: z
                .url()
                .meta({
                  description:
                    'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
                  examples: [
                    'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
                  ],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of background processes on your account' }),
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
    .input(z.object({ processId: z.coerce.bigint().pipe(z.int64()) }))
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unique identifier of the process', examples: [217] }),
        name: z
          .enum([
            'IMPORTUSER',
            'SEARCH_EXPORT_USERS',
            'TRANS-CALC',
            'TRANS-GLOBAL-CALC',
            'CAMPAIGN_PROCESSING',
            'LIST_EXPORT',
            'CONTACT_EXPORT',
          ])
          .meta({ description: 'Name/type of the process', examples: ['IMPORTUSER'] }),
        status: z
          .enum(['queued', 'processing', 'completed', 'failed', 'cancelled'])
          .meta({ description: 'Current status of the process', examples: ['completed'] }),
        info: z
          .object({
            import: z
              .object({
                invalid_emails: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'URL to CSV file containing invalid email addresses, or null if none',
                  })
                  .exactOptional(),
                duplicate_contact_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'URL to CSV file containing duplicate contact IDs, or null if none',
                  })
                  .exactOptional(),
                duplicate_ext_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'URL to CSV file containing duplicate external IDs, or null if none',
                  })
                  .exactOptional(),
                duplicate_email_id: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'URL to CSV file containing duplicate email IDs, or null if none',
                  })
                  .exactOptional(),
                duplicate_phone_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'URL to CSV file containing duplicate phone numbers, or null if none',
                  })
                  .exactOptional(),
                duplicate_whatsapp_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                  })
                  .exactOptional(),
                duplicate_landline_number_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'URL to CSV file containing duplicate landline numbers, or null if none',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Import process details with URLs to CSV reports' })
              .exactOptional(),
          })
          .meta({
            description:
              'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
          })
          .exactOptional(),
        export_url: z
          .url()
          .meta({
            description:
              'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
            examples: [
              'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
            ],
          })
          .exactOptional(),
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
    .input(z.object({ ip: z.string().exactOptional(), domain: z.string().exactOptional() }))
    .output(
      z.object({
        senders: z
          .array(
            z.object({
              active: z
                .boolean()
                .meta({
                  description: 'Status of sender (true=activated, false=deactivated)',
                  examples: [true],
                }),
              email: z
                .email()
                .meta({
                  description: 'From Email associated to the sender',
                  examples: ['support@example.com'],
                }),
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Id of the sender', examples: [1] }),
              ips: z
                .array(
                  z.object({
                    domain: z
                      .string()
                      .meta({ description: 'Domain of the IP', examples: ['example.com'] }),
                    ip: z
                      .string()
                      .meta({
                        description: 'Dedicated IP available in your account',
                        examples: ['203.0.113.100'],
                      }),
                    weight: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Weight of the IP for this sender', examples: [50] }),
                  }),
                )
                .meta({
                  description:
                    'List of dedicated IP(s) available in the account. This\ndata is displayed only for dedicated IPs. For standard accounts,\nthis will be an empty array.',
                }),
              name: z
                .string()
                .meta({
                  description: 'From Name associated to the sender',
                  examples: ['Support Team'],
                }),
            }),
          )
          .meta({ description: 'List of the senders available in your account' })
          .exactOptional(),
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
      z.object({
        email: z
          .email()
          .meta({
            description:
              'From email to use for the sender. A verification email will be\nsent to this address.',
            examples: ['support@example.com'],
          }),
        ips: z
          .array(
            z.object({
              domain: z
                .string()
                .meta({ description: 'Domain of the IP', examples: ['example.com'] }),
              ip: z
                .string()
                .meta({
                  description: 'Dedicated IP available in your account',
                  examples: ['203.0.113.100'],
                }),
              weight: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(1n).max(100n))
                .meta({
                  description:
                    "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                  examples: [50],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              '**Mandatory in case of dedicated IP**. IPs to associate to the\nsender. Not required for standard accounts.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'From Name to use for the sender', examples: ['Support Team'] }),
      }),
    )
    .output(
      z.object({
        dkimError: z
          .boolean()
          .meta({
            description:
              'Status of DKIM configuration for the sender (true = DKIM not\nwell configured, false = DKIM well configured)',
            examples: [false],
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the Sender created', examples: [15] }),
        spfError: z
          .boolean()
          .meta({
            description:
              'Status of SPF configuration for the sender (true = SPF not\nwell configured, false = SPF well configured)',
            examples: [false],
          })
          .exactOptional(),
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
      z.object({
        domains: z
          .array(
            z.object({
              id: z
                .string()
                .meta({
                  description: 'Unique identifier of the domain',
                  examples: ['67e57b40130375f045064c45'],
                }),
              domain_name: z
                .string()
                .meta({ description: 'Domain name', examples: ['mycompany.com'] }),
              authenticated: z
                .boolean()
                .meta({
                  description:
                    'Status of domain authentication (true=authenticated,\nfalse=non authenticated)',
                  examples: [true],
                }),
              verified: z
                .boolean()
                .meta({
                  description: 'Status of domain verification (true=verified, false=non\nverified)',
                  examples: [true],
                }),
              ip: z
                .string()
                .nullable()
                .meta({
                  description: 'Dedicated IP associated with domain (null if none)',
                  examples: ['192.168.1.100'],
                })
                .exactOptional(),
              provider: z
                .string()
                .meta({ description: 'DNS provider for the domain', examples: ['Cloudflare'] }),
              creator: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description: "Creator's user ID",
                      examples: ['62e4fce597550d0b0177cb0c'],
                    }),
                  email: z
                    .string()
                    .meta({
                      description: "Creator's email address",
                      examples: ['admin@mycompany.com'],
                    }),
                  creationDate: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description: 'Domain creation date',
                      examples: ['2025-03-27T16:22:24+00:00'],
                    }),
                })
                .meta({ description: 'Information about who created the domain' }),
            }),
          )
          .meta({ description: 'List of the domains available in your account' }),
        count: z.int().meta({ description: 'Total number of domains', examples: [23] }),
        current_page: z.int().meta({ description: 'Current page number', examples: [1] }),
        total_pages: z.int().meta({ description: 'Total number of pages', examples: [1] }),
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
      z.object({
        name: z
          .hostname()
          .meta({ description: 'Domain name to be added', examples: ['mycompany.com'] }),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the Domain created', examples: [5] }),
        domain_name: z.string().meta({ description: 'Domain name', examples: ['mycompany.com'] }),
        domain_provider: z
          .string()
          .meta({ description: 'Detected domain provider', examples: ['Cloudflare'] })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description: 'Success message with next steps',
            examples: ['Domain added successfully. To authenticate it, add following DNS records'],
          }),
        dns_records: z
          .object({
            brevo_code: z
              .object({
                host_name: z.string().meta({ description: 'DNS record hostname', examples: ['@'] }),
                type: z.string().meta({ description: 'DNS record type', examples: ['TXT'] }),
                value: z
                  .string()
                  .meta({ description: 'DNS record value', examples: ['brevo-code=abc123def456'] }),
                status: z
                  .boolean()
                  .meta({
                    description: 'Whether the record is properly configured',
                    examples: [false],
                  }),
              })
              .meta({ description: 'Brevo verification code record' }),
            dkim_record: z
              .object({
                host_name: z
                  .string()
                  .meta({ description: 'DNS record hostname', examples: ['mail._domainkey'] }),
                type: z.string().meta({ description: 'DNS record type', examples: ['TXT'] }),
                value: z
                  .string()
                  .meta({
                    description: 'DNS record value',
                    examples: ['v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN...'],
                  }),
                status: z
                  .boolean()
                  .meta({
                    description: 'Whether the record is properly configured',
                    examples: [false],
                  }),
              })
              .meta({ description: 'DKIM authentication record' }),
            dmarc_record: z
              .object({
                host_name: z
                  .string()
                  .meta({ description: 'DNS record hostname', examples: ['_dmarc'] }),
                type: z.string().meta({ description: 'DNS record type', examples: ['TXT'] }),
                value: z
                  .string()
                  .meta({
                    description: 'DNS record value',
                    examples: ['v=DMARC1; p=none; rua=mailto:dmarc@mycompany.com'],
                  }),
                status: z
                  .boolean()
                  .meta({
                    description: 'Whether the record is properly configured',
                    examples: [false],
                  }),
              })
              .meta({ description: 'DMARC policy record' }),
          })
          .meta({ description: 'DNS records required for domain authentication' })
          .exactOptional(),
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
    .input(z.object({ domainName: z.string() }))
    .output(
      z.object({
        domain: z.string().meta({ description: 'Domain name', examples: ['mycompany.com'] }),
        verified: z
          .boolean()
          .meta({
            description: 'Status of domain verification (true=verified, false=non\nverified)',
            examples: [true],
          }),
        authenticated: z
          .boolean()
          .meta({
            description:
              'Status of domain authentication (true=authenticated, false=non\nauthenticated)',
            examples: [false],
          }),
        dns_records: z
          .object({
            brevo_code: z
              .object({
                host_name: z.string().meta({ description: 'DNS record hostname', examples: ['@'] }),
                type: z.string().meta({ description: 'DNS record type', examples: ['TXT'] }),
                value: z
                  .string()
                  .meta({ description: 'DNS record value', examples: ['brevo-code=abc123def456'] }),
                status: z
                  .boolean()
                  .meta({
                    description: 'Whether the record is properly configured',
                    examples: [true],
                  }),
              })
              .meta({ description: 'Brevo verification code record' }),
            dkim_record: z
              .object({
                host_name: z
                  .string()
                  .meta({ description: 'DNS record hostname', examples: ['mail._domainkey'] }),
                type: z.string().meta({ description: 'DNS record type', examples: ['TXT'] }),
                value: z
                  .string()
                  .meta({
                    description: 'DNS record value',
                    examples: ['v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN...'],
                  }),
                status: z
                  .boolean()
                  .meta({
                    description: 'Whether the record is properly configured',
                    examples: [true],
                  }),
              })
              .meta({ description: 'DKIM authentication record' }),
            dmarc_record: z
              .object({
                host_name: z
                  .string()
                  .meta({ description: 'DNS record hostname', examples: ['_dmarc'] }),
                type: z.string().meta({ description: 'DNS record type', examples: ['TXT'] }),
                value: z
                  .string()
                  .meta({
                    description: 'DNS record value',
                    examples: ['v=DMARC1; p=quarantine; rua=mailto:dmarc@mycompany.com'],
                  }),
                status: z
                  .boolean()
                  .meta({
                    description: 'Whether the record is properly configured',
                    examples: [true],
                  }),
              })
              .meta({ description: 'DMARC policy record' }),
          })
          .meta({ description: 'DNS records configuration and status' }),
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
    .input(z.object({ domainName: z.string() })),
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
    .input(z.object({ domainName: z.string() }))
    .output(
      z.object({
        domain_name: z
          .string()
          .meta({ description: 'Domain name that was authenticated', examples: ['mycompany.com'] }),
        message: z
          .string()
          .meta({
            description: 'Success message confirming authentication',
            examples: ['Domain has been authenticated successfully.'],
          }),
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
      z.object({
        ips: z
          .array(
            z.object({
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'ID of the dedicated IP', examples: [1] }),
              active: z
                .boolean()
                .meta({
                  description: 'Status of the IP (true=active, false=inactive)',
                  examples: [true],
                }),
              domain: z
                .string()
                .meta({
                  description: 'Domain associated to the IP',
                  examples: ['mailing.enterprise.com'],
                }),
              ip: z
                .string()
                .meta({ description: 'Dedicated IP address', examples: ['192.168.1.100'] }),
            }),
          )
          .meta({
            description:
              'Dedicated IP(s) available on your account. Returns empty array\nfor standard accounts without dedicated IPs.',
          }),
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
      z.object({
        senderId: z.coerce.bigint().pipe(z.int64()),
        email: z
          .email()
          .meta({
            description: 'From Email to update the sender',
            examples: ['newsupport@mycompany.com'],
          })
          .exactOptional(),
        ips: z
          .array(
            z.object({
              domain: z
                .string()
                .meta({ description: 'Domain of the IP', examples: ['mycompany.com'] }),
              ip: z
                .string()
                .meta({
                  description: 'Dedicated IP available in your account',
                  examples: ['192.168.1.100'],
                }),
              weight: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(1n).max(100n))
                .meta({
                  description:
                    "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                  examples: [50],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              '**Only in case of dedicated IP**. IPs to associate to the\nsender. If passed, will replace all the existing IPs. Not required for standard accounts.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'From Name to update the sender', examples: ['Support Team'] })
          .exactOptional(),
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
    .input(z.object({ senderId: z.coerce.bigint().pipe(z.int64()) })),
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
    .input(z.object({ senderId: z.coerce.bigint().pipe(z.int64()) }))
    .output(
      z.object({
        ips: z
          .array(
            z.object({
              domain: z
                .string()
                .meta({
                  description: 'Domain associated to the IP',
                  examples: ['mailing.enterprise.com'],
                }),
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'ID of the dedicated IP', examples: [3] }),
              ip: z
                .string()
                .meta({ description: 'Dedicated IP address', examples: ['192.168.1.100'] }),
              weight: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Weight of the IP for this sender', examples: [75] }),
            }),
          )
          .meta({
            description:
              'Dedicated IP(s) linked to a sender. Returns empty array for standard accounts\nwithout dedicated IPs.',
          }),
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
      z.object({
        senderId: z.coerce.bigint().pipe(z.int64()),
        otp: z
          .int()
          .min(100000)
          .max(999999)
          .meta({ description: '6 digit OTP received on email', examples: [123456] }),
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
      z.object({
        type: z
          .enum(['marketing', 'transactional', 'inbound'])
          .default('transactional')
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(z.object({ webhooks: z.array(GetWebhookSchema) })),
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
      z.object({
        auth: z
          .object({
            token: z
              .string()
              .meta({
                description: 'Webhook authentication token',
                examples: ['test-auth-token1234'],
              })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'Type of authentication', examples: ['bearer'] })
              .exactOptional(),
          })
          .meta({ description: 'Add authentication on webhook url' })
          .exactOptional(),
        batched: z
          .boolean()
          .meta({ description: 'To send batched webhooks', examples: [true] })
          .exactOptional(),
        channel: z
          .enum(['email', 'sms'])
          .default('email')
          .meta({ description: 'Channel of the webhook', examples: ['email'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Description of the webhook',
            examples: ['Webhook triggered on unsubscription'],
          })
          .exactOptional(),
        domain: z
          .string()
          .meta({
            description: 'Inbound domain of webhook, required in case of event type\n`inbound`',
            examples: ['example.com'],
          })
          .exactOptional(),
        events: z
          .array(
            z
              .enum([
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
              ])
              .meta({ examples: ['unsubscribed'] }),
          )
          .meta({
            description:
              'Events triggering the webhook. Required for transactional and\nmarketing types, optional for inbound type (defaults to\n`inboundEmailProcessed`). Possible values for **Transactional**\ntype webhook: `sent` OR `request`, `delivered`, `hardBounce`,\n`softBounce`, `blocked`, `spam`, `invalid`, `deferred`, `click`,\n`opened`, `uniqueOpened` and `unsubscribed`. Possible values for\n**Marketing** type webhook: `spam`, `opened`, `click`,\n`hardBounce`, `softBounce`, `unsubscribed`, `listAddition`,\n`delivered`, `contactUpdated` & `contactDeleted`. Possible values\nfor **Inbound** type webhook: `inboundEmailProcessed`.',
          })
          .exactOptional(),
        headers: z
          .array(
            z.object({
              key: z
                .string()
                .meta({ description: 'Header key name', examples: ['cf-secret'] })
                .exactOptional(),
              value: z
                .string()
                .meta({ description: 'Header value', examples: ['test-header-value'] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Custom headers to be send with webhooks' })
          .exactOptional(),
        type: z
          .enum(['transactional', 'marketing', 'inbound'])
          .default('transactional')
          .meta({ description: 'Type of the webhook', examples: ['marketing'] })
          .exactOptional(),
        url: z
          .url()
          .meta({ description: 'URL of the webhook', examples: ['http://requestb.in/173lyyx1'] }),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the object created', examples: [5] }),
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
      z.xor([
        z.object({
          days: z
            .int()
            .meta({
              description:
                "Number of days in the past including today (positive\ninteger). _Not compatible with 'startDate' and 'endDate'_",
              examples: [7],
            })
            .exactOptional(),
          email: z
            .string()
            .meta({
              description: 'Filter the history for a specific email',
              examples: ['example@brevo.com'],
            })
            .exactOptional(),
          endDate: z
            .string()
            .meta({
              description:
                'Mandatory if startDate is used. Ending date of the report\n(YYYY-MM-DD). Must be greater than equal to startDate',
              examples: ['2023-02-17'],
            })
            .exactOptional(),
          event: z
            .enum([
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
            ])
            .meta({
              description: 'Filter the history for a specific event type',
              examples: ['request'],
            }),
          messageId: z
            .string()
            .meta({
              description:
                'Filter the history for a specific message id. Applicable\nonly for transactional webhooks.',
              examples: ['<23befbae-1505-47a8-bd27-e30ef739f32c@fr.sib>'],
            })
            .exactOptional(),
          notifyURL: z
            .string()
            .meta({
              description: 'Webhook URL to receive CSV file link',
              examples: ['https://brevo.com'],
            }),
          sort: z
            .string()
            .meta({ description: 'Sorting order of records (asc or desc)', examples: ['desc'] })
            .exactOptional(),
          startDate: z
            .string()
            .meta({
              description:
                'Mandatory if endDate is used. Starting date of the history\n(YYYY-MM-DD). Must be lower than equal to endDate',
              examples: ['2023-02-13'],
            })
            .exactOptional(),
          type: z
            .enum(['transactional', 'marketing'])
            .meta({
              description: 'Filter the history based on webhook type',
              examples: ['transactional'],
            }),
          webhookId: z
            .int()
            .meta({ description: 'Filter the history for a specific webhook id', examples: [2345] })
            .exactOptional(),
        }),
      ]),
    )
    .output(
      z.object({
        processId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the process created', examples: [78] }),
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
    .input(z.object({ webhookId: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        webhookId: z.coerce.bigint().pipe(z.int64()),
        auth: z
          .object({
            token: z
              .string()
              .meta({
                description: 'Webhook authentication token',
                examples: ['test-auth-token1234'],
              })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'Type of authentication', examples: ['bearer'] })
              .exactOptional(),
          })
          .meta({ description: 'Add authentication on webhook url' })
          .exactOptional(),
        batched: z
          .boolean()
          .meta({ description: 'To send batched webhooks', examples: [true] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Description of the webhook',
            examples: ['Webhook triggered on contact hardbounce'],
          })
          .exactOptional(),
        domain: z
          .string()
          .meta({
            description: 'Inbound domain of webhook, used in case of event type `inbound`',
            examples: ['example.com'],
          })
          .exactOptional(),
        events: z
          .array(
            z
              .enum([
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
              ])
              .meta({ examples: ['hardBounce'] }),
          )
          .meta({
            description:
              '- Events triggering the webhook. Possible values for\n**Transactional** type webhook: #### `sent` OR `request`,\n`delivered`, `hardBounce`, `softBounce`, `blocked`, `spam`,\n`invalid`, `deferred`, `click`, `opened`, `uniqueOpened` and\n`unsubscribed` - Possible values for **Marketing** type webhook:\n#### `spam`, `opened`, `click`, `hardBounce`, `softBounce`,\n`unsubscribed`, `listAddition` & `delivered` - Possible values\nfor **Inbound** type webhook: #### `inboundEmailProcessed`\n#### `reply`',
          })
          .exactOptional(),
        headers: z
          .array(
            z.object({
              key: z
                .string()
                .meta({ description: 'Header key name', examples: ['cf-secret'] })
                .exactOptional(),
              value: z
                .string()
                .meta({ description: 'Header value', examples: ['test-header-value'] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Custom headers to be send with webhooks' })
          .exactOptional(),
        url: z
          .url()
          .meta({ description: 'URL of the webhook', examples: ['http://requestb.in/173lyyx1'] })
          .exactOptional(),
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
    .input(z.object({ webhookId: z.coerce.bigint().pipe(z.int64()) })),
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
      z.object({
        search: z.string().exactOptional(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        authType: z.enum(['basic', 'token', 'noAuth']).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(500n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int().meta({ description: 'Total number of feeds', examples: [18] }),
        feeds: z
          .array(
            z.object({
              id: z
                .uuidv4()
                .meta({
                  description: 'Unique identifier of the feed',
                  examples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'],
                }),
              name: z
                .string()
                .meta({ description: 'Name of the feed', examples: ['Product Catalog Feed'] }),
              url: z
                .url()
                .meta({
                  description: 'URL of the external data source',
                  examples: ['https://api.example.com/products'],
                }),
              authType: z
                .enum(['basic', 'token', 'noAuth'])
                .meta({
                  description: 'Authentication type for accessing the feed',
                  examples: ['token'],
                }),
              username: z
                .string()
                .meta({
                  description:
                    "Username for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
                  examples: ['apiuser'],
                })
                .exactOptional(),
              password: z
                .string()
                .meta({
                  description:
                    "Password for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
                  examples: ['apipass'],
                })
                .exactOptional(),
              token: z
                .string()
                .meta({
                  description:
                    "Token for token-based authentication. Only returned when authType is 'token'. Excluded when authType is 'basic' or 'noAuth'.",
                  examples: ['abc123token456'],
                })
                .exactOptional(),
              maxRetries: z
                .int()
                .min(1)
                .max(5)
                .meta({
                  description: 'Maximum number of retry attempts for failed requests',
                  examples: [3],
                }),
              cache: z
                .boolean()
                .meta({ description: 'Whether to cache the feed response', examples: [true] }),
              headers: z
                .array(
                  z.object({
                    name: z
                      .string()
                      .meta({ description: 'Header name', examples: ['Authorization'] }),
                    value: z
                      .string()
                      .meta({ description: 'Header value', examples: ['Bearer xyz789'] }),
                  }),
                )
                .nullable()
                .meta({ description: 'Custom HTTP headers for the feed request' })
                .exactOptional(),
              createdAt: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'Feed creation timestamp',
                  examples: ['2025-09-18T13:29:27.208Z'],
                }),
              modifiedAt: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'Feed last modification timestamp',
                  examples: ['2025-09-18T13:29:27.208Z'],
                }),
            }),
          )
          .meta({ description: 'List of external feeds' }),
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
      z.object({
        name: z
          .string()
          .meta({ description: 'Name of the feed', examples: ['Product Catalog Feed'] }),
        url: z
          .url()
          .meta({
            description: 'URL of the external data source',
            examples: ['https://api.example.com/products'],
          }),
        authType: z
          .enum(['basic', 'token', 'noAuth'])
          .default('noAuth')
          .meta({ description: 'Authentication type for accessing the feed', examples: ['token'] })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description: "Username for basic authentication (required if authType is 'basic')",
            examples: ['api_user'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description: "Password for basic authentication (required if authType is 'basic')",
            examples: ['secure_pass123'],
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description: "Token for token-based authentication (required if authType is 'token')",
            examples: ['token_abc123'],
          })
          .exactOptional(),
        maxRetries: z
          .int()
          .min(1)
          .max(5)
          .default(5)
          .meta({
            description: 'Maximum number of retry attempts for failed requests',
            examples: [3],
          })
          .exactOptional(),
        cache: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to cache the feed response', examples: [true] })
          .exactOptional(),
        headers: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Header name', examples: ['Authorization'] }),
              value: z.string().meta({ description: 'Header value', examples: ['Bearer xyz789'] }),
            }),
          )
          .meta({ description: 'Custom HTTP headers for the feed request' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .uuidv4()
          .meta({
            description: 'UUID of the created feed',
            examples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'],
          }),
      }),
    ),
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
    .input(z.object({ uuid: z.uuidv4() }))
    .output(
      z.object({
        id: z
          .uuidv4()
          .meta({
            description: 'Unique identifier of the feed',
            examples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'],
          }),
        name: z
          .string()
          .meta({ description: 'Name of the feed', examples: ['Product Catalog Feed'] }),
        url: z
          .url()
          .meta({
            description: 'URL of the external data source',
            examples: ['https://api.example.com/products'],
          }),
        authType: z
          .enum(['basic', 'token', 'noAuth'])
          .meta({ description: 'Authentication type for accessing the feed', examples: ['token'] }),
        username: z
          .string()
          .nullable()
          .meta({
            description:
              "Username for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
            examples: ['api_user'],
          })
          .exactOptional(),
        password: z
          .string()
          .nullable()
          .meta({
            description:
              "Password for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
            examples: ['secure_pass123'],
          })
          .exactOptional(),
        token: z
          .string()
          .nullable()
          .meta({
            description:
              "Token for token-based authentication. Only returned when authType is 'token'. Excluded from response when authType is 'basic' or 'noAuth'.",
            examples: ['token_abc123'],
          })
          .exactOptional(),
        headers: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Header name', examples: ['Authorization'] }),
              value: z.string().meta({ description: 'Header value', examples: ['Bearer xyz789'] }),
            }),
          )
          .nullable()
          .meta({ description: 'Custom HTTP headers for the feed request' })
          .exactOptional(),
        maxRetries: z
          .int()
          .min(1)
          .max(5)
          .meta({
            description: 'Maximum number of retry attempts for failed requests',
            examples: [3],
          }),
        cache: z
          .boolean()
          .meta({ description: 'Whether to cache the feed response', examples: [true] }),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Feed creation timestamp', examples: ['2025-09-18T13:29:27.208Z'] }),
        modifiedAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Feed last modification timestamp',
            examples: ['2025-09-18T13:29:27.208Z'],
          }),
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
      z.object({
        uuid: z.uuidv4(),
        name: z
          .string()
          .meta({ description: 'Name of the feed', examples: ['Updated Product Catalog'] })
          .exactOptional(),
        url: z
          .url()
          .meta({
            description: 'URL of the external data source',
            examples: ['https://api.newstore.com/products/v2'],
          })
          .exactOptional(),
        authType: z
          .enum(['basic', 'token', 'noAuth'])
          .meta({ description: 'Authentication type for accessing the feed', examples: ['token'] })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: 'Username for basic authentication', examples: ['apiuser'] })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description: 'Password for basic authentication',
            examples: ['newsecurepass456'],
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description: 'Token for token-based authentication',
            examples: ['newabc123token789'],
          })
          .exactOptional(),
        headers: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Header name', examples: ['X-API-Version'] }),
              value: z.string().meta({ description: 'Header value', examples: ['v2'] }),
            }),
          )
          .meta({ description: 'Custom HTTP headers for the feed request' })
          .exactOptional(),
        maxRetries: z
          .int()
          .min(1)
          .max(5)
          .meta({
            description: 'Maximum number of retry attempts for failed requests',
            examples: [3],
          })
          .exactOptional(),
        cache: z
          .boolean()
          .meta({ description: 'Whether to cache the feed response', examples: [true] })
          .exactOptional(),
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
    .input(z.object({ uuid: z.uuidv4() })),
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
      z.object({
        object_type: z.string().meta({ examples: ['vehicle'] }),
        records: z
          .array(
            z.xor([
              z.object({
                associations: z
                  .array(
                    z.object({
                      object_type: z
                        .string()
                        .meta({
                          description: 'Type of the associated object',
                          examples: ['garage'],
                        }),
                      action: z
                        .enum(['link', 'unlink'])
                        .meta({
                          description:
                            'Action to perform on the association. - `link`: Create association between records (default if not provided) - `unlink`: Remove association between records. Idempotent — unlinking a non-existing association is a no-op success.\n',
                          examples: ['link'],
                        })
                        .exactOptional(),
                      records: z
                        .array(
                          z.object({
                            identifiers: z
                              .object({
                                ext_id: z
                                  .string()
                                  .meta({
                                    description:
                                      'External ID of the associated record in your system.',
                                    examples: ['9ab4c8d2ef'],
                                  })
                                  .exactOptional(),
                                id: z
                                  .int()
                                  .meta({
                                    description:
                                      'Internal ID of the associated object record generated by Brevo.',
                                    examples: [435435],
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Identifiers for the associated object record. Provide either `ext_id` or `id`.',
                              })
                              .exactOptional(),
                          }),
                        )
                        .min(1)
                        .max(100),
                    }),
                  )
                  .min(0)
                  .max(10)
                  .meta({
                    description:
                      'List of associations for the object record. Maximum 20 total entries allowed, with a maximum of 10 link actions and 10 unlink actions. Each entry specifies an object_type and an action (link or unlink). Unlink is idempotent — removing a non-existing association does not return an error. Both associated records must already exist before creating a link.\n',
                  })
                  .exactOptional(),
                attributes: z
                  .object({})
                  .meta({
                    description:
                      'Key-value pairs of attribute data for the object record. Each key must be the attribute **key** (e.g., `company_name`, `engine_type`), not the attribute label (e.g., "Company Name", "Engine Type"). Only attributes that already exist in the object schema will be accepted — unknown keys are silently ignored. Minimum 1 attribute is required.\n\nFor `category` or `multiple_category` attributes, set the value to the option **key** (not the option label or option ID). You can find available option keys in the `options` array returned by the GET attributes endpoint, or in the frontend under each attribute\'s settings.\n\nFor example, use the option key "hybrid" not the label "Hybrid" — using the label will be silently ignored.\n\nFor `multiple_choice` type, pass an **array of option keys** (not display labels). For example, if options have keys `"sunroof"` and `"leather_seats"`, pass `["sunroof", "leather_seats"]`.\n',
                    examples: [
                      {
                        text_attribute: 'Metallic gray sedan',
                        number_attribute: 18500,
                        boolean_attribute: true,
                        date_attribute: '2023-10-17T07:54:25.242Z',
                        category_attribute: 'sedan',
                        user_attribute: 'user@example.com',
                        multiple_choice_attribute: ['sunroof', 'leather_seats'],
                        multiple_category_attribute: ['safety', 'comfort'],
                      },
                    ],
                  })
                  .exactOptional(),
                identifiers: z
                  .object({
                    ext_id: z
                      .string()
                      .meta({
                        description:
                          'ext_id is ID of record in the external system that client wants to store in the object system.',
                      })
                      .exactOptional(),
                    id: z
                      .int()
                      .meta({
                        description: 'Internal ID of the object record generated by Brevo',
                        examples: [16789],
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "Identifiers for the object record. Supports `id` (singular, not `ids`) or `ext_id`.\n- `ext_id`: Your external system's identifier for this record.\n- `id`: Internal Brevo record ID — can only be used for **updating** existing records, not for creation.\nNOTE:\n- This is an optional field. If no identifier is provided, Brevo auto-generates an internal ID that you can use for future operations.\n- If both `ext_id` and `id` are provided, `id` takes precedence and the operation is treated as an update. It is recommended to provide only one identifier per record.\n",
                    examples: [{ ext_id: '507f1f77bc' }],
                  })
                  .exactOptional(),
              }),
            ]),
          )
          .min(1)
          .max(1000)
          .meta({
            description:
              'List of object records to be upsert. Each record can have attributes, identifiers, and associations.',
          }),
      }),
    )
    .output(
      z.object({
        message: z
          .string()
          .meta({ examples: ['Batch object records are being processed'] })
          .exactOptional(),
        processId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Unique Id for the batch process used to track the status of the batch. **How to use this processId:**   Refer to the [Get process status API](https://developers.brevo.com/reference/get-process) to check the execution status of this batch using the returned `processId`.',
            examples: [21],
          })
          .exactOptional(),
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
      z.object({
        object_type: z.string().meta({ examples: ['vehicle'] }),
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(1000n)),
        page_num: z.coerce.bigint().pipe(z.int64().min(1n)),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        association: z.enum(['true', 'false']).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Total number of object records for an object type.',
            examples: [350],
          })
          .exactOptional(),
        records: z
          .array(
            z.object({
              associations: z
                .array(
                  z.xor([
                    z.object({
                      object_type: z
                        .string()
                        .meta({
                          description: 'Type of the associated object',
                          examples: ['garage'],
                        })
                        .exactOptional(),
                      records: z
                        .array(
                          z.xor([
                            z.object({
                              identifiers: z
                                .object({
                                  id: z
                                    .int()
                                    .meta({
                                      description:
                                        'Internal ID of the object record generated by Brevo',
                                      examples: [12345],
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description:
                                    'Identifiers attached with the associated object record.',
                                })
                                .exactOptional(),
                            }),
                            z.object({
                              identifiers: z
                                .object({
                                  id: z
                                    .int()
                                    .meta({
                                      description:
                                        'Internal ID of the object record generated by Brevo',
                                      examples: [45678],
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description:
                                    'Identifiers attached with the associated object record.',
                                })
                                .exactOptional(),
                            }),
                          ]),
                        )
                        .exactOptional(),
                    }),
                    z.object({
                      object_type: z
                        .string()
                        .meta({
                          description: 'Type of the associated object',
                          examples: ['insurance'],
                        })
                        .exactOptional(),
                      records: z
                        .array(
                          z.xor([
                            z.object({
                              identifiers: z
                                .object({
                                  id: z
                                    .int()
                                    .meta({
                                      description:
                                        'Internal ID of the insurance object record generated by Brevo',
                                      examples: [98765],
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description:
                                    'Identifiers attached with the associated object record. Only includes the internal ID.',
                                })
                                .exactOptional(),
                            }),
                            z.object({
                              identifiers: z
                                .object({
                                  id: z
                                    .int()
                                    .meta({
                                      description:
                                        'Internal ID of the insurance object record generated by Brevo',
                                      examples: [87654],
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description:
                                    'Identifiers attached with the associated object record. Only includes the internal ID.',
                                })
                                .exactOptional(),
                            }),
                          ]),
                        )
                        .exactOptional(),
                    }),
                  ]),
                )
                .meta({
                  description:
                    'List of associations for the object record. If association query param is true it will return 5 associated records per association.',
                })
                .exactOptional(),
              attributes: z
                .object({})
                .meta({
                  description:
                    'Key-value pairs of attribute data for the object record. Each key is the attribute **key** (e.g., `company_name`, `engine_type`), not the attribute label (e.g., "Company Name", "Engine Type"). Only attributes that already exist in the object schema will be present.\nFor `category` or `multiple_category` attributes, the value is the option **key** (not the option label or option ID).\n',
                  examples: [
                    {
                      make: 'Toyota',
                      model: 'Corolla',
                      color: 'Black',
                      year: 2020,
                      engine_type: 'hybrid',
                    },
                  ],
                })
                .exactOptional(),
              createdAt: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'Timestamp when the object record was created',
                  examples: ['2025-07-22T10:20:30Z'],
                })
                .exactOptional(),
              identifiers: z
                .object({
                  ext_id: z
                    .string()
                    .meta({
                      description: 'External ID of the record in your system.',
                      examples: ['507f1f77bc'],
                    })
                    .exactOptional(),
                  id: z
                    .int()
                    .meta({
                      description: 'Internal ID of the object record generated by Brevo.',
                      examples: [16789],
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "Identifiers for the object record. Supports `id` (singular, not `ids`) or `ext_id`.\n- `ext_id`: Your external system's identifier for this record.\n- `id`: Internal Brevo record ID.\n",
                })
                .exactOptional(),
              updatedAt: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'Timestamp when the object record was last updated',
                  examples: ['2025-07-22T10:20:30Z'],
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
      z.object({
        object_type: z.string().meta({ examples: ['vehicle'] }),
        identifiers: z
          .xor([
            z.object({
              ids: z
                .array(z.int())
                .max(1000)
                .meta({ description: 'List of object record IDs', examples: [[101, 102, 103]] }),
            }),
            z.object({
              ext_ids: z
                .array(z.string())
                .max(1000)
                .meta({
                  description: 'List of external record identifiers',
                  examples: [['ext-001', 'ext-002']],
                }),
            }),
          ])
          .meta({
            description:
              'Either `ids` or `ext_ids` must be provided, but not both in the same request.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        processId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Identifier for batch process tracking', examples: [21] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Batch object records are being processed for deletion'] })
          .exactOptional(),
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
      z.object({
        object_type: z.string().meta({ examples: ['vehicle'] }),
        id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [16789] })
          .exactOptional(),
        ext_id: z
          .string()
          .meta({ examples: ['507f1f77bc'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: ['jane.doe@example.com'] })
          .exactOptional(),
        sms: z
          .string()
          .meta({ examples: ['33612345678'] })
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(5),
          )
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64().min(0n))
          .default(0n)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        has_more: z
          .boolean()
          .meta({
            description: '`true` when at least one more associated record exists after this page.',
            examples: [true],
          })
          .exactOptional(),
        items: z
          .array(
            z.object({
              object: z
                .object({
                  attributes: z
                    .object({})
                    .meta({
                      description:
                        'Key-value pairs of attribute data for the associated record. Each key is the attribute **key** (e.g., `company_name`, `engine_type`), not the attribute label (e.g., "Company Name", "Engine Type").\nFor `category` or `multiple_category` attributes, the value is the option **key** (not the option label or option ID).\nFor contacts, attribute keys are returned in lowercase, for example `email`, `first_name`, `last_name`, `sms` and `ext_id`.\n',
                      examples: [{ name: 'Downtown Motors', city: 'Paris' }],
                    })
                    .exactOptional(),
                  created_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Timestamp when the associated record was created. Not returned for contacts.',
                      examples: ['2026-07-22T10:20:30Z'],
                    })
                    .exactOptional(),
                  ext_id: z
                    .string()
                    .meta({
                      description:
                        'External ID of the associated record in your system. Not returned for contacts, whose external ID is available as `attributes.ext_id`.',
                      examples: ['f7e8d9c0ba'],
                    })
                    .exactOptional(),
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Internal ID of the associated record generated by Brevo.',
                      examples: [12345],
                    })
                    .exactOptional(),
                  updated_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Timestamp when the associated record was last updated. Not returned for contacts.',
                      examples: ['2026-07-22T10:20:30Z'],
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'The associated record. `ext_id`, `attributes`, `created_at` and `updated_at` are omitted when they are not available for the record.',
                })
                .exactOptional(),
              type: z
                .string()
                .meta({
                  description: 'Object type of the associated record.',
                  examples: ['garage'],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Associated records for this page, up to 20 per page. Fewer when the last page is reached, empty when the source record has no matching associations.',
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The offset that was requested.', examples: [0] })
          .exactOptional(),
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())).max(20),
          )
          .exactOptional(),
        segmentId: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        listIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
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
      z.object({
        attributes: z
          .record(z.string(), z.xor([z.number(), z.string(), z.boolean(), z.array(z.string())]))
          .meta({
            description:
              'Pass the set of attributes and their values. The attribute\'s parameter should be passed in capital letter while creating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored. **These attributes must be present in your Brevo account**. For eg: **{"FNAME":"Elly", "LNAME":"Roger", "COUNTRIES": ["India","China"]}**\n',
            examples: [{ COUNTRIES: ['India', 'China'], FNAME: 'Elly', LNAME: 'Roger' }],
          })
          .exactOptional(),
        email: z
          .email()
          .meta({
            description:
              'Email address of the user. **Mandatory if "ext_id"  & "SMS" field is not passed.**\n',
            examples: ['elly@example.com'],
          })
          .exactOptional(),
        emailBlacklisted: z
          .boolean()
          .meta({
            description:
              'Set this field to blacklist the contact for emails (emailBlacklisted = true)',
            examples: [false],
          })
          .exactOptional(),
        ext_id: z
          .string()
          .meta({ description: 'Pass your own Id to create a contact.', examples: ['externalId'] })
          .exactOptional(),
        listIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of the list to add the contact to', examples: [36] }),
          )
          .meta({ description: 'Ids of the lists to add the contact to' })
          .exactOptional(),
        smsBlacklisted: z
          .boolean()
          .meta({
            description: 'Set this field to blacklist the contact for SMS (smsBlacklisted = true)',
            examples: [false],
          })
          .exactOptional(),
        smtpBlacklistSender: z
          .array(z.email())
          .meta({
            description:
              'transactional email forbidden sender for contact. Use only for email Contact ( only available if updateEnabled = true )',
          })
          .exactOptional(),
        updateEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Facilitate to update the existing contact in the same request (updateEnabled = true)',
            examples: [false],
          })
          .exactOptional(),
        forceMerge: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When true, if the contact being created shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
            examples: [true],
          })
          .exactOptional(),
        getId: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When true, the response returns the `id` of the surviving contact after merge.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the contact when a new contact is created', examples: [122] })
          .exactOptional(),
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
      z.object({
        attributes: z
          .array(
            z.object({
              calculatedValue: z
                .string()
                .meta({
                  description: 'Calculated value formula',
                  examples: ['COUNT[ORDER_ID,ORDER_DATE,==,NOW(-1)]'],
                })
                .exactOptional(),
              category: z
                .enum(['normal', 'transactional', 'category', 'calculated', 'global'])
                .meta({ description: 'Category of the attribute', examples: ['category'] }),
              enumeration: z
                .array(
                  z.object({
                    label: z
                      .string()
                      .meta({
                        description: 'Label of the "category" type attribute',
                        examples: ['Women'],
                      }),
                    value: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description:
                          'Numeric ID of the "category" type attribute value. Set to 0 when the raw value cannot be converted to an integer (for example non-numeric values such as "en" or "fr"). Refer to `valueStr` for the original string representation.',
                        examples: [1],
                      }),
                    valueStr: z
                      .string()
                      .meta({
                        description:
                          'String representation of the "category" type attribute value. Always contains the original value as stored. Use this field when the attribute value is non-numeric (e.g. "en", "fr") or when you need the exact string form alongside the numeric `value`.',
                        examples: ['1'],
                      }),
                  }),
                )
                .meta({ description: 'Parameter only available for "category" type attributes.' })
                .exactOptional(),
              multiCategoryOptions: z
                .array(
                  z
                    .string()
                    .meta({
                      description: 'Options of the "multiple-choice" type attribute',
                      examples: ['USA'],
                    }),
                )
                .meta({
                  description: 'Parameter only available for "multiple-choice" type attributes.',
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'Name of the attribute', examples: ['LASTNAME'] }),
              type: z
                .enum(['text', 'date', 'float', 'id', 'boolean', 'multiple-choice', 'user'])
                .meta({ description: 'Type of the attribute', examples: ['text'] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Listing of available contact attributes in your account' }),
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
      z.object({
        attributeCategory: z.enum(['normal', 'transactional', 'category', 'calculated', 'global']),
        attributeName: z.string(),
        enumeration: z
          .array(
            z.object({
              label: z.string().meta({ description: 'Label of the value', examples: ['Women'] }),
              value: z.int().meta({ description: 'Id of the value', examples: [1] }),
            }),
          )
          .meta({
            description:
              'List of values and labels that the attribute can take. **Use only if the attribute\'s category is "category"**. None of the category options can exceed max 200 characters. For example: **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
          })
          .exactOptional(),
        isRecurring: z
          .boolean()
          .meta({
            description:
              "Type of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
            examples: [true],
          })
          .exactOptional(),
        multiCategoryOptions: z
          .array(z.string())
          .meta({
            description:
              'List of options you want to add for multiple-choice attribute. **Use only if the attribute\'s category is "normal" and attribute\'s type is "multiple-choice". None of the multicategory options can exceed max 200 characters.** For example: **["USA","INDIA"]**\n',
          })
          .exactOptional(),
        type: z
          .enum(['text', 'date', 'float', 'boolean', 'id', 'category', 'multiple-choice', 'user'])
          .meta({
            description:
              "Type of the attribute. **Use only if the attribute's category is 'normal', 'category' or 'transactional'** Type **user and multiple-choice** is only available if the category is **normal** attribute Type **id** is only available if the category is **transactional** attribute Type **category** is only available if the category is **category** attribute\n",
            examples: ['text'],
          })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description:
              "Value of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
            examples: ['COUNT[BLACKLISTED,BLACKLISTED,<,NOW()]'],
          })
          .exactOptional(),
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
      z.object({
        attributeCategory: z.enum(['category', 'calculated', 'global', 'normal']),
        attributeName: z.string(),
        enumeration: z
          .array(
            z.object({
              label: z.string().meta({ description: 'Label of the value', examples: ['Men'] }),
              value: z.int().meta({ description: 'Id of the value', examples: [1] }),
            }),
          )
          .meta({
            description:
              'List of the values and labels that the attribute can take. **Use only if the attribute\'s category is "category"** None of the category options can exceed max 200 characters. For example, **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
          })
          .exactOptional(),
        multiCategoryOptions: z
          .array(z.string())
          .meta({
            description:
              'Use this option to add multiple-choice attributes options only if the attribute\'s category is "normal". **This option is specifically designed for updating multiple-choice attributes. None of the multicategory options can exceed max 200 characters.**. For example: **["USA","INDIA"]**\n',
          })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description:
              "Value of the attribute to update. **Use only if the attribute's category is 'calculated' or 'global'**\n",
            examples: ['COUNT[BLACKLISTED,BLACKLISTED,<,NOW()]'],
          })
          .exactOptional(),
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
      z.object({
        attributeCategory: z.enum(['normal', 'transactional', 'category', 'calculated', 'global']),
        attributeName: z.string(),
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
      z.object({
        attributeType: z.literal('multiple-choice'),
        multipleChoiceAttribute: z.string(),
        multipleChoiceAttributeOption: z.string(),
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
      z.object({
        contacts: z
          .array(
            z.object({
              attributes: z
                .record(z.string(), z.any())
                .meta({
                  description:
                    'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attribtes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger"}**. Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
                  examples: [{ EMAIL: 'newemail@domain.com', FNAME: 'Ellie', LNAME: 'Roger' }],
                })
                .exactOptional(),
              email: z
                .email()
                .meta({
                  description:
                    'Email address of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
                  examples: ['elly@example.com'],
                })
                .exactOptional(),
              emailBlacklisted: z
                .boolean()
                .meta({
                  description:
                    'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
                  examples: [false],
                })
                .exactOptional(),
              ext_id: z
                .string()
                .meta({
                  description: 'Pass your own Id to update ext_id of a contact.',
                  examples: ['UpdateExternalId'],
                })
                .exactOptional(),
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'id of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
                  examples: [31],
                })
                .exactOptional(),
              listIds: z
                .array(
                  z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Id of the list to add the contact to', examples: [65] }),
                )
                .meta({ description: 'Ids of the lists to add the contact to' })
                .exactOptional(),
              sms: z
                .string()
                .meta({
                  description:
                    'SMS of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
                  examples: ['+91xxxxxxxxxx'],
                })
                .exactOptional(),
              smsBlacklisted: z
                .boolean()
                .meta({
                  description:
                    'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
                  examples: [true],
                })
                .exactOptional(),
              smtpBlacklistSender: z
                .array(z.email())
                .meta({
                  description:
                    'transactional email forbidden sender for contact. Use only for email Contact',
                })
                .exactOptional(),
              unlinkListIds: z
                .array(
                  z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Id of the list to remove the contact from',
                      examples: [36],
                    }),
                )
                .meta({ description: 'Ids of the lists to remove the contact from' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of contacts to be updated' })
          .exactOptional(),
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
      z.object({
        attributes: z
          .record(z.string(), z.xor([z.number(), z.string(), z.boolean(), z.array(z.string())]))
          .meta({
            description:
              "Pass the set of attributes and their values. **These attributes must be present in your Brevo account**. For eg. **{'FNAME':'Elly', 'LNAME':'Roger', 'COUNTRIES': ['India','China']}**\n",
            examples: [{ COUNTRIES: ['India', 'China'], FNAME: 'Elly', LNAME: 'Roger' }],
          })
          .exactOptional(),
        contactPixelTrackingConsent: z
          .boolean()
          .meta({
            description:
              'Consent of the DOI recipient for open (pixel) and click tracking in the double opt-in confirmation email, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
            examples: [true],
          })
          .exactOptional(),
        email: z
          .email()
          .meta({
            description:
              'Email address where the confirmation email will be sent. This email address will be the identifier for all other contact attributes.',
            examples: ['elly@example.com'],
          }),
        excludeListIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of the list', examples: [36] }),
          )
          .meta({ description: 'Lists under user account where contact should not be added' })
          .exactOptional(),
        includeListIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of the list', examples: [36] }),
          )
          .meta({ description: 'Lists under user account where contact should be added' }),
        redirectionUrl: z
          .url()
          .meta({
            description:
              'URL of the web page that user will be redirected to after clicking on the double opt in URL. When editing your DOI template you can reference this URL by using the tag **{{ params.DOIurl }}**.\n',
            examples: ['http://requestb.in/173lyyx1'],
          }),
        templateId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the Double opt-in (DOI) template', examples: [2] }),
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
      z.object({
        customContactFilter: z
          .object({
            actionForContacts: z
              .enum(['allContacts', 'subscribed', 'unsubscribed', 'unsubscribedPerList'])
              .meta({
                description:
                  '**Mandatory if neither actionForEmailCampaigns nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of the provided action, restricted to the contacts selected by the other filters below. * **allContacts** - Fetch all the selected contacts. * **subscribed & unsubscribed** - Fetch the subscribed / unsubscribed (blacklisted via any means) contacts among the selected contacts. * **unsubscribedPerList** - Fetch the contacts that are unsubscribed from the given listId only; this action requires listId.\n\nThe selection must be narrowed by at least one of **listId**, **segmentId**, **modifiedSince** or **createdSince**. Any of them can be combined with the action, so for example `unsubscribed` together with `modifiedSince` exports the contacts that are currently blocklisted and were modified after the given date-time, with no list or segment involved.\n',
              })
              .exactOptional(),
            actionForEmailCampaigns: z
              .enum([
                'openers',
                'nonOpeners',
                'clickers',
                'nonClickers',
                'unsubscribed',
                'hardBounces',
                'softBounces',
              ])
              .meta({
                description:
                  '**Mandatory if neither actionForContacts nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of provided action applied on email campaigns. * **openers & nonOpeners** - emailCampaignId is mandatory. Fetch the list of readers / non-readers for a particular email campaign. * **clickers & nonClickers** - emailCampaignId is mandatory. Fetch the list of clickers / non-clickers for a particular email campaign. * **unsubscribed** - emailCampaignId is mandatory. Fetch the list of all unsubscribed (blacklisted via any means) contacts for a particular email campaign. * **hardBounces & softBounces** - emailCampaignId is optional. Fetch the list of hard bounces / soft bounces for a particular / all email campaign(s).\n',
              })
              .exactOptional(),
            actionForSmsCampaigns: z
              .enum(['hardBounces', 'softBounces', 'unsubscribed'])
              .meta({
                description:
                  '**Mandatory if neither actionForContacts nor actionForEmailCampaigns is passed.** This will export the contacts on the basis of provided action applied on sms campaigns. * **unsubscribed** - Fetch the list of all unsubscribed (blacklisted via any means) contacts for all / particular sms campaigns. * **hardBounces & softBounces** - Fetch the list of hard bounces / soft bounces for all / particular sms campaigns.\n',
              })
              .exactOptional(),
            createdSince: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts created after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset.\n',
                examples: ['2026-10-01T00:00:00.000Z'],
              })
              .exactOptional(),
            emailCampaignId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Considered only if **actionForEmailCampaigns** is passed, ignored otherwise. **Mandatory if action is one of the following - openers, nonOpeners, clickers, nonClickers, unsubscribed.** The id of the email campaign for which the corresponding action shall be applied in the filter.\n',
                examples: [12],
              })
              .exactOptional(),
            listId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'ID of the list. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
                examples: [2],
              })
              .exactOptional(),
            modifiedSince: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  "Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts modified after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset. Note that a contact's modification date changes on any update, not only on a subscription change.\n",
                examples: ['2026-10-01T00:00:00.000Z'],
              })
              .exactOptional(),
            segmentId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'ID of the segment. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
                examples: [2],
              })
              .exactOptional(),
            smsCampaignId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Considered only if **actionForSmsCampaigns** is passed, ignored otherwise. The id of sms campaign for which the corresponding action shall be applied in the filter.\n',
                examples: [12],
              })
              .exactOptional(),
          })
          .meta({ description: 'Set the filter for the contacts to be exported.\n' }),
        disableNotification: z
          .boolean()
          .default(false)
          .meta({
            description:
              'To avoid generating the email notification upon contact export, pass **true**',
            examples: [false],
          })
          .exactOptional(),
        exportAttributes: z
          .array(z.string().meta({ examples: ['NAME'] }))
          .meta({
            description:
              "List of all the attributes that you want to export. **These attributes must be present in your contact database. It is required if exportMandatoryAttributes is set false. ** For example: **['fname', 'lname', 'email']**\n",
          })
          .exactOptional(),
        exportMandatoryAttributes: z
          .boolean()
          .default(true)
          .meta({
            description: 'To export mandatory attributes like EMAIL, ADDED_TIME, MODIFIED_TIME',
            examples: [false],
          })
          .exactOptional(),
        exportMetadata: z
          .array(z.string().meta({ examples: ['_listIds'] }))
          .meta({
            description: 'Export metadata of contacts such as _listIds, ADDED_TIME, MODIFIED_TIME.',
          })
          .exactOptional(),
        exportDateInUTC: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether the date fields createdAt, modifiedAt in the exported data should be returned in UTC format.',
            examples: [true],
          })
          .exactOptional(),
        exportSubscriptionStatus: z
          .array(z.string().meta({ examples: ['email_marketing'] }))
          .meta({
            description:
              'Export subscription status of contacts for email & sms marketting. Pass email_marketing to obtain the marketing email subscription status & sms_marketing to retrieve the marketing SMS status of the contact.',
          })
          .exactOptional(),
        notifyUrl: z
          .url()
          .meta({
            description:
              'Webhook that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
            examples: ['http://requestb.in/173lyyx1'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        processId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the process created', examples: [78] }),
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(50n)).default(10n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of folders available in your account', examples: [10] })
          .exactOptional(),
        folders: z.array(GetFolderSchema).exactOptional(),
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
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the object created', examples: [5] }),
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
    .input(z.object({ folderId: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        folderId: z.coerce.bigint().pipe(z.int64()),
        name: z
          .string()
          .meta({ description: 'Name of the folder', examples: ['Wordpress Contacts'] })
          .exactOptional(),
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
    .input(z.object({ folderId: z.coerce.bigint().pipe(z.int64()) })),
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
      z.object({
        folderId: z.coerce.bigint().pipe(z.int64()),
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(50n)).default(10n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of lists in the folder', examples: [6] })
          .exactOptional(),
        lists: z.array(GetListSchema).exactOptional(),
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
      z.object({
        disableNotification: z
          .boolean()
          .default(false)
          .meta({ description: 'To disable email notification', examples: [false] })
          .exactOptional(),
        emailBlacklist: z
          .boolean()
          .default(false)
          .meta({ description: 'To blacklist all the contacts for email', examples: [false] })
          .exactOptional(),
        emptyContactsAttributes: z
          .boolean()
          .default(false)
          .meta({
            description:
              'To facilitate the choice to erase any attribute of the existing contacts with empty value. emptyContactsAttributes = true means the empty fields in your import will erase any attribute that currently contain data in Brevo, & emptyContactsAttributes = false means the empty fields will not affect your existing data ( **only available if `updateExistingContacts` set to true **)\n',
            examples: [true],
          })
          .exactOptional(),
        fileBody: z
          .string()
          .meta({
            description:
              '**Mandatory if fileUrl and jsonBody is not defined.** CSV content to be imported. Use semicolon to separate multiple attributes. **Maximum allowed file body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of file body size while parsing. Please use fileUrl instead to import bigger files.\n',
            examples: [
              'NAME;SURNAME;EMAIL\nSmith;John;john.smith@example.com\nRoger;Ellie;ellie36@example.com',
            ],
          })
          .exactOptional(),
        fileUrl: z
          .url()
          .meta({
            description:
              '**Mandatory if fileBody and jsonBody is not defined.** URL of the file to be imported (**no local file**). Possible file formats: #### .txt, .csv, .json\n',
            examples: ['https://importfile.domain.com'],
          })
          .exactOptional(),
        jsonBody: z
          .array(
            z
              .object({
                attributes: z
                  .any()
                  .meta({ description: 'List of attributes to be imported' })
                  .exactOptional(),
                email: z.string().exactOptional(),
              })
              .meta({
                examples: [
                  {
                    attributes: {
                      BIRTHDAY: '11/02/1989',
                      COUNTRY: 'DE',
                      FNAME: 'Dicky',
                      LANDLINE_NUMBER: '33689965433',
                      LNAME: 'Noemi',
                      PREFERED_COLOR: 'BLACK',
                      SMS: '33689965433',
                      WHATSAPP: '33689965433',
                    },
                    email: 'ndicky0@ocn.ne.jp',
                  },
                ],
              }),
          )
          .meta({
            description:
              '**Mandatory if fileUrl and fileBody is not defined.** JSON content to be imported. **Maximum allowed json body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of json body size while parsing. Please use fileUrl instead to import bigger files.\n',
          })
          .exactOptional(),
        listIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description: 'List Id in which the contacts shall be imported',
                examples: [76],
              }),
          )
          .meta({
            description:
              '**Mandatory if newList is not defined.** Ids of the lists in which the contacts shall be imported. For example, **[2, 4, 7]**.\n',
          })
          .exactOptional(),
        consentGroupIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Consent group Id', examples: [1] }),
          )
          .meta({
            description:
              '**Optional.** Ids of the consent groups to which all imported contacts will be added. Requires consent groups to be enabled for the organisation. For example, **[1, 3]**.\n',
          })
          .exactOptional(),
        newList: z
          .object({
            folderId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Id of the folder where this new list shall be created. **Mandatory if listName is not empty**\n',
                examples: [2],
              })
              .exactOptional(),
            listName: z
              .string()
              .meta({
                description:
                  'List with listName will be created first and users will be imported in it. **Mandatory if listIds is empty**.\n',
                examples: ['ContactImport - 2017-05'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'To create a new list and import the contacts into it, pass the listName and an optional folderId.',
          })
          .exactOptional(),
        notifyUrl: z
          .url()
          .meta({
            description:
              'URL that will be called once the import process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
            examples: ['http://requestb.in/173lyyx1'],
          })
          .exactOptional(),
        smsBlacklist: z
          .boolean()
          .default(false)
          .meta({ description: 'To blacklist all the contacts for sms', examples: [false] })
          .exactOptional(),
        updateExistingContacts: z
          .boolean()
          .default(true)
          .meta({
            description: 'To facilitate the choice to update the existing contacts',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        processId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the process created', examples: [78] }),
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(50n)).default(10n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of lists in your account', examples: [150] })
          .exactOptional(),
        lists: z
          .array(
            z.intersection(
              GetListSchema,
              z.object({
                folderId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'ID of the folder', examples: [2] }),
              }),
            ),
          )
          .meta({ description: 'Listing of all the lists available in your account' })
          .exactOptional(),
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
      z.object({
        folderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Id of the parent folder in which this list is to be created',
            examples: [2],
          }),
        name: z
          .string()
          .meta({ description: 'Name of the list', examples: ['Magento Customer - ES'] }),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the object created', examples: [5] }),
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
      z.object({
        listId: z.coerce.bigint().pipe(z.int64()),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        GetListSchema,
        z.object({
          campaignStats: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'ID of the campaign', examples: [143] }),
                stats: GetCampaignStatsSchema,
              }),
            )
            .exactOptional(),
          createdAt: z
            .string()
            .meta({
              description: 'Creation UTC date-time of the list (YYYY-MM-DDTHH:mm:ss.SSSZ)',
              examples: ['2017-03-13T17:05:09Z'],
            }),
          dynamicList: z
            .boolean()
            .meta({
              description:
                'Status telling if the list is dynamic or not (true=dynamic, false=not dynamic)',
              examples: [false],
            })
            .exactOptional(),
          folderId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'ID of the folder', examples: [2] }),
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
      z.object({
        listId: z.coerce.bigint().pipe(z.int64()),
        folderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Id of the folder in which the list is to be moved. Either of the two parameters (name, folderId) can be updated at a time.',
            examples: [2],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the list. Either of the two parameters (name, folderId) can be updated at a time.',
            examples: ['Magento Customer - ES'],
          })
          .exactOptional(),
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
    .input(z.object({ listId: z.coerce.bigint().pipe(z.int64()) })),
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
      z.object({
        listId: z.coerce.bigint().pipe(z.int64()),
        modifiedSince: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(500n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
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
    .input(z.object({ listId: z.coerce.bigint().pipe(z.int64()) }))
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
    .input(z.object({ listId: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(50n)).default(10n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of Segments in your account', examples: [10] })
          .exactOptional(),
        segments: z
          .array(
            z.object({
              categoryName: z
                .string()
                .meta({ description: 'Name of the Segment Category', examples: ['New Category'] }),
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'ID of the segment', examples: [23] }),
              segmentName: z
                .string()
                .meta({ description: 'Name of the Segment', examples: ['My Segment'] }),
              updatedAt: z
                .string()
                .meta({
                  description:
                    'Last update UTC date-time of the segment (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                  examples: ['2017-03-13T17:05:09Z'],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Listing of all the segments available in your account' })
          .exactOptional(),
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(50n)).default(10n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        name: z.string().exactOptional(),
        signupMode: z.enum(['manual', 'automatic']).exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        name: z
          .string()
          .meta({ description: 'New name for the consent group (max 255 characters)' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'New description (max 500 characters)' })
          .exactOptional(),
        signupMode: z
          .enum(['manual', 'automatic'])
          .meta({ description: 'New signup mode' })
          .exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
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
      z.object({
        identifier: z.union([
          z.string(),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ]),
        identifierType: z
          .enum([
            'email_id',
            'phone_id',
            'contact_id',
            'ext_id',
            'whatsapp_id',
            'landline_number_id',
          ])
          .exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        GetContactDetailsSchema,
        z.object({
          statistics: z
            .object({
              clicked: z
                .array(
                  z.object({
                    campaignId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description: 'ID of the campaign which generated the event',
                        examples: [3],
                      }),
                    links: z
                      .array(
                        z.object({
                          count: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({
                              description: 'Number of clicks on this link for the campaign',
                              examples: [1],
                            }),
                          eventTime: z
                            .string()
                            .meta({
                              description: 'UTC date-time of the event',
                              examples: ['2017-03-12T20:15:13Z'],
                            }),
                          ip: z
                            .string()
                            .meta({
                              description: 'IP from which the user has clicked on the link',
                              examples: ['165.87.3.15'],
                            }),
                          url: z
                            .string()
                            .meta({
                              description: 'URL of the clicked link',
                              examples: ['www.myshop.com'],
                            }),
                        }),
                      )
                      .meta({ description: 'Listing of the clicked links for the campaign' }),
                  }),
                )
                .meta({ description: 'Listing of the clicks generated by the contact' })
                .exactOptional(),
              complaints: z
                .array(
                  z.object({
                    campaignId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description: 'ID of the campaign which generated the event',
                        examples: [3],
                      }),
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                  }),
                )
                .meta({ description: 'Listing of the complaints generated by the contact' })
                .exactOptional(),
              delivered: z
                .array(
                  z.object({
                    campaignId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description: 'ID of the campaign which generated the event',
                        examples: [3],
                      }),
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                  }),
                )
                .meta({ description: 'Listing of the delivered campaign for the contact' })
                .exactOptional(),
              hardBounces: z
                .array(
                  z.object({
                    campaignId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description: 'ID of the campaign which generated the event',
                        examples: [3],
                      }),
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                  }),
                )
                .meta({ description: 'Listing of the hard bounces generated by the contact' })
                .exactOptional(),
              messagesSent: z
                .array(
                  z.object({
                    campaignId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description: 'ID of the campaign which generated the event',
                        examples: [3],
                      }),
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                  }),
                )
                .meta({ description: 'Listing of the sent campaign for the contact' })
                .exactOptional(),
              opened: z
                .array(
                  z.object({
                    campaignId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description: 'ID of the campaign which generated the event',
                        examples: [3],
                      }),
                    count: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Number of openings for the campaign', examples: [1] }),
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                    ip: z
                      .string()
                      .meta({
                        description: 'IP from which the user has opened the email',
                        examples: ['165.87.3.15'],
                      }),
                  }),
                )
                .meta({ description: 'Listing of the openings generated by the contact' })
                .exactOptional(),
              softBounces: z
                .array(
                  z.object({
                    campaignId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description: 'ID of the campaign which generated the event',
                        examples: [3],
                      }),
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                  }),
                )
                .meta({ description: 'Listing of the soft bounces generated by the contact' })
                .exactOptional(),
              transacAttributes: z
                .array(z.object({}))
                .meta({ description: 'Listing of the transactional attributes for the contact' })
                .exactOptional(),
              unsubscriptions: z
                .object({
                  adminUnsubscription: z
                    .array(
                      z.object({
                        eventTime: z
                          .string()
                          .meta({
                            description: 'UTC date-time of the event',
                            examples: ['2017-03-12T20:15:13Z'],
                          }),
                        ip: z
                          .string()
                          .meta({
                            description: 'IP from which the user has been unsubscribed',
                            examples: ['165.87.3.15'],
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Contact has been unsubscribed from the administrator' }),
                  userUnsubscription: z
                    .array(
                      z.object({
                        campaignId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'ID of the campaign which generated the event',
                            examples: [3],
                          }),
                        eventTime: z
                          .string()
                          .meta({
                            description: 'UTC date-time of the event',
                            examples: ['2017-03-12T20:15:13Z'],
                          }),
                        ip: z
                          .string()
                          .meta({
                            description: 'IP from which the user has unsubscribed',
                            examples: ['165.87.3.15'],
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description: 'Contact unsubscribe via unsubscription link in a campaign',
                    }),
                })
                .meta({ description: 'Listing of the unsubscription for the contact' })
                .exactOptional(),
            })
            .meta({ description: 'Campaign statistics of the contact' }),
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
      z.object({
        identifier: z.union([
          z.string(),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ]),
        identifierType: z
          .enum([
            'email_id',
            'contact_id',
            'ext_id',
            'phone_id',
            'whatsapp_id',
            'landline_number_id',
          ])
          .exactOptional(),
        attributes: z
          .record(z.string(), z.xor([z.number(), z.string(), z.boolean(), z.array(z.string())]))
          .meta({
            description:
              'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attributes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger", "COUNTRIES":["India","China"]}**. The attribute\'s parameter should be passed in capital letter while updating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored .Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
            examples: [
              {
                COUNTRIES: ['India', 'China'],
                EMAIL: 'newemail@domain.com',
                FNAME: 'Ellie',
                LNAME: 'Roger',
              },
            ],
          })
          .exactOptional(),
        emailBlacklisted: z
          .boolean()
          .meta({
            description:
              'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
            examples: [false],
          })
          .exactOptional(),
        ext_id: z
          .string()
          .meta({
            description: 'Pass your own Id to update ext_id of a contact.',
            examples: ['updateExternalId'],
          })
          .exactOptional(),
        listIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of the list to add the contact to', examples: [65] }),
          )
          .meta({ description: 'Ids of the lists to add the contact to' })
          .exactOptional(),
        smsBlacklisted: z
          .boolean()
          .meta({
            description:
              'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
            examples: [true],
          })
          .exactOptional(),
        smtpBlacklistSender: z
          .array(z.email())
          .meta({
            description:
              'transactional email forbidden sender for contact. Use only for email Contact',
          })
          .exactOptional(),
        unlinkListIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of the list to remove the contact from', examples: [36] }),
          )
          .meta({ description: 'Ids of the lists to remove the contact from' })
          .exactOptional(),
        forceMerge: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When true, if the contact being updated shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
            examples: [true],
          })
          .exactOptional(),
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
      z.object({
        identifier: z.union([
          z.string(),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ]),
        identifierType: z
          .enum([
            'email_id',
            'contact_id',
            'ext_id',
            'phone_id',
            'whatsapp_id',
            'landline_number_id',
          ])
          .exactOptional(),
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
      z.object({
        identifier: z.union([
          z.string(),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ]),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          clicked: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                links: z.array(
                  z.object({
                    count: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description: 'Number of clicks on this link for the campaign',
                        examples: [1],
                      }),
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                    ip: z
                      .string()
                      .meta({
                        description: 'IP from which the user has clicked on the link',
                        examples: ['165.87.3.15'],
                      }),
                    url: z
                      .string()
                      .meta({
                        description: 'URL of the clicked link',
                        examples: ['www.myshop.com'],
                      }),
                  }),
                ),
              }),
            )
            .exactOptional(),
          complaints: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
              }),
            )
            .exactOptional(),
          delivered: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
              }),
            )
            .exactOptional(),
          hardBounces: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
              }),
            )
            .exactOptional(),
          messagesSent: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
              }),
            )
            .exactOptional(),
          opened: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                count: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Number of openings of the campaign', examples: [3] }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
                ip: z
                  .string()
                  .meta({
                    description: 'IP from which the user has opened the campaign',
                    examples: ['165.87.3.15'],
                  }),
              }),
            )
            .exactOptional(),
          softBounces: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
              }),
            )
            .exactOptional(),
          transacAttributes: z
            .array(
              z.object({
                orderDate: z.iso
                  .date()
                  .meta({ description: 'Date of the order', examples: ['2017-03-12'] }),
                orderId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'ID of the order', examples: [248] }),
                orderPrice: z
                  .float32()
                  .meta({ description: 'Price of the order', examples: [24.99] }),
              }),
            )
            .exactOptional(),
          unsubscriptions: z
            .object({
              adminUnsubscription: z
                .array(
                  z.object({
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                    ip: z
                      .string()
                      .meta({
                        description: 'IP from which the user has been unsubscribed',
                        examples: ['165.87.3.15'],
                      })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Contact has been unsubscribed from the administrator' }),
              userUnsubscription: z
                .array(
                  z.object({
                    campaignId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description: 'ID of the campaign which generated the event',
                        examples: [3],
                      }),
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                    ip: z
                      .string()
                      .meta({
                        description: 'IP from which the user has unsubscribed',
                        examples: ['165.87.3.15'],
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description: 'Contact has unsubscribed via the unsubscription link in the email',
                }),
            })
            .exactOptional(),
        })
        .meta({ description: 'Campaign Statistics for the contact' }),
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
      z.object({
        agentEmail: z
          .email()
          .meta({
            description:
              "Agent's email address. When sending online pings from a standalone system, it's hard to maintain a 1-to-1 relationship between the users of both systems. In this case, an agent can be specified by their email address. If there's no agent with the specified email address in your Brevo organization, a dummy agent will be created automatically.",
          })
          .exactOptional(),
        agentId: z
          .string()
          .meta({
            description:
              'Agent ID. It can be found on the agent\'s page or received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a>. Alternatively, you can use `agentEmail` + `agentName` + `receivedFrom` instead (all 3 fields required).',
          })
          .exactOptional(),
        agentName: z.string().meta({ description: "Agent's name." }).exactOptional(),
        receivedFrom: z
          .string()
          .meta({
            description:
              'Mark your messages to distinguish messages created by you from the others.',
          })
          .exactOptional(),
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
      z.object({
        agentEmail: z
          .email()
          .meta({
            description:
              "Agent's email address. When sending messages from a standalone system, it's hard to maintain a 1-to-1 relationship between the users of both systems. In this case, an agent can be specified by their email address.",
          })
          .exactOptional(),
        agentId: z
          .string()
          .meta({
            description:
              'Agent ID. It can be found on the agent\'s page or received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a>. Alternatively, you can use `agentEmail` + `agentName` + `receivedFrom` instead (all 3 fields required).',
          })
          .exactOptional(),
        agentName: z.string().meta({ description: "Agent's name." }).exactOptional(),
        receivedFrom: z
          .string()
          .meta({
            description:
              'Mark your messages to distinguish messages created by you from the others.',
          })
          .exactOptional(),
        text: z.string().meta({ description: 'Message text.' }),
        visitorId: z
          .string()
          .meta({
            description:
              'Visitor\'s ID received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a> or generated by you to <a href="https://developers.brevo.com/docs/customize-the-widget#identifying-existing-users">bind an existing user account to Conversations</a>.',
          }),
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
    .input(z.object({ id: z.string() }))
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
    .input(
      z.object({ id: z.string(), text: z.string().meta({ description: 'The new message text.' }) }),
    )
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
    .input(z.object({ id: z.string() })),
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
      z.object({
        agentId: z
          .string()
          .meta({
            description:
              'Agent ID. It can be found on the agent\'s page or received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a>.',
          })
          .exactOptional(),
        groupId: z
          .string()
          .meta({ description: "Group ID. It can be found on the group's page." })
          .exactOptional(),
        text: z.string().meta({ description: 'Message text.' }),
        visitorId: z
          .string()
          .meta({
            description:
              'Visitor\'s ID received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a> or generated by you to <a href="https://developers.brevo.com/docs/customize-the-widget#identifying-existing-users">bind an existing user account to Conversations</a>.',
          }),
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
    .input(z.object({ id: z.string() }))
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
    .input(
      z.object({ id: z.string(), text: z.string().meta({ description: 'The new message text.' }) }),
    )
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
    .input(z.object({ id: z.string() })),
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
      z.object({
        groupId: z.any().meta({ description: 'Group ID. It can be found on group’s page.' }),
      }),
    )
    .output(
      z.object({
        groupId: z
          .any()
          .meta({ description: 'group ID the visitor was assigned to' })
          .exactOptional(),
        visitorId: z.any().meta({ description: 'visitor ID' }).exactOptional(),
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
        isDeleted: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        categories: z.array(GetCategoryDetailsSchema),
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of categories', examples: [17655] }),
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
      z.object({
        deletedAt: z
          .string()
          .meta({
            description:
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
            examples: ['2017-05-12T12:30:00Z'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Unique Category ID as saved in the shop\n', examples: ['CAT123'] }),
        isDeleted: z
          .boolean()
          .meta({ description: "category deleted from the shop's database", examples: [true] })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
            examples: ['Electronics'],
          })
          .exactOptional(),
        updateEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Facilitate to update the existing category in the same request (updateEnabled = true)',
            examples: [false],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'URL to the category',
            examples: ['http://mydomain.com/category/electronics'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .string()
          .meta({
            description: 'ID of the category when a new category is created',
            examples: ['CAT123'],
          })
          .exactOptional(),
      }),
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
      z.object({
        categories: z
          .array(
            z.object({
              deletedAt: z
                .string()
                .meta({
                  description:
                    "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
                  examples: ['2017-05-12T12:30:00Z'],
                })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'Unique Category ID as saved in the shop\n',
                  examples: ['CAT123'],
                }),
              isDeleted: z
                .boolean()
                .meta({
                  description: "category deleted from the shop's database",
                  examples: [true],
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
                  examples: ['Electronics'],
                })
                .exactOptional(),
              url: z
                .string()
                .meta({
                  description: 'URL to the category',
                  examples: ['http://mydomain.com/category/electronics'],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'array of categories objects' }),
        updateEnabled: z
          .boolean()
          .meta({
            description:
              'Facilitate to update the existing categories in the same request (updateEnabled = true)',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        createdCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of the new created categories', examples: [7] })
          .exactOptional(),
        updatedCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of the existing categories updated', examples: [5] })
          .exactOptional(),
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
    .input(z.object({ id: z.string() }))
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        sortBy: z
          .enum(['createdAt', 'remainingCoupons', 'expirationDate'])
          .default('createdAt')
          .exactOptional(),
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
      z.object({
        defaultCoupon: z
          .string()
          .meta({ description: 'Default coupons collection name', examples: ['Winter'] }),
        expirationDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
            examples: ['2022-01-02T00:00:00Z'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the coupons collection', examples: ['10%OFF'] }),
        remainingCouponsAlert: z
          .int()
          .meta({
            description:
              'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
            examples: [5],
          })
          .exactOptional(),
        remainingDaysAlert: z
          .int()
          .meta({
            description:
              'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
            examples: [5],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .uuidv4()
          .meta({
            description: 'The id of the created collection',
            examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
          }),
      }),
    ),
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
    .input(z.object({ id: z.uuidv4() }))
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
      z.object({
        id: z.uuidv4(),
        defaultCoupon: z
          .string()
          .meta({
            description: 'A default coupon to be used in case there are no coupons left',
            examples: ['10 OFF'],
          })
          .exactOptional(),
        expirationDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
            examples: ['2024-01-01T00:00:00Z'],
          })
          .exactOptional(),
        remainingCouponsAlert: z
          .int()
          .meta({
            description:
              'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
            examples: [5],
          })
          .exactOptional(),
        remainingDaysAlert: z
          .int()
          .meta({
            description:
              'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
            examples: [5],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        defaultCoupon: z
          .string()
          .meta({ description: 'The default coupon of the collection', examples: ['10 OFF'] }),
        id: z
          .uuidv4()
          .meta({
            description: 'The id of the collection',
            examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
          }),
        name: z
          .string()
          .meta({ description: 'The name of the collection', examples: ['SummerPromotions'] }),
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
      z.object({
        collectionId: z
          .uuidv4()
          .meta({
            description: 'The id of the coupon collection for which the coupons will be created',
            examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
          }),
        coupons: z
          .array(z.string().meta({ description: 'Name of the coupon', examples: ['Uf12AF'] }))
          .min(1)
          .max(10000)
          .refine((val) => new Set(val).size === val.length),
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
      z.object({
        periodFrom: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-01-02T00:00:00Z'] })
          .exactOptional(),
        periodTo: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-01-03T00:00:00Z'] })
          .exactOptional(),
        'emailCampaignId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['sale'] })),
          )
          .exactOptional(),
        'smsCampaignId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'automationWorkflowEmailId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'automationWorkflowSmsId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z.array(ConversionSourceMetricsSchema).meta({
          description: 'List of conversion attribution metrics',
          examples: [
            [
              {
                averageBasket: 3,
                conversionSource: 'email_campaign',
                id: 'sale01',
                ordersCount: 300,
                revenue: 900,
              },
              {
                averageBasket: 4,
                conversionSource: 'email_campaign',
                id: 'sale02',
                ordersCount: 200,
                revenue: 800,
              },
            ],
          ],
        }),
        totals: z
          .object({ averageBasket: z.float32(), ordersCount: z.number(), revenue: z.float32() })
          .meta({
            description: 'Attribution list aggregated totals',
            examples: [{ averageBasket: 3.4, ordersCount: 500, revenue: 1700 }],
          }),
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
      z.object({
        conversionSource: z.enum([
          'email_campaign',
          'sms_campaign',
          'automation_workflow_email',
          'automation_workflow_sms',
        ]),
        conversionSourceId: z.string().meta({ examples: ['sale'] }),
      }),
    )
    .output(
      z.intersection(ConversionSourceMetricsSchema, z.object({ newCustomersCount: z.number() })),
    ),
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
      z.object({
        conversionSource: z.enum([
          'email_campaign',
          'sms_campaign',
          'automation_workflow_email',
          'automation_workflow_sms',
        ]),
        conversionSourceId: z.string().meta({ examples: ['sale'] }),
      }),
    )
    .output(
      z.object({
        products: z
          .array(
            z.object({
              id: z.string().meta({ examples: ['1'] }),
              imageUrl: z
                .string()
                .meta({ examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Milky Way Galaxy'] })
                .exactOptional(),
              ordersCount: z
                .int()
                .meta({ examples: [200] })
                .exactOptional(),
              price: z
                .float32()
                .meta({ examples: [1000] })
                .exactOptional(),
              revenue: z
                .float32()
                .meta({ examples: [999.99] })
                .exactOptional(),
              sku: z
                .string()
                .meta({ examples: ['sku-1'] })
                .exactOptional(),
              url: z
                .string()
                .meta({ examples: ['https://mydomain.com/products/alpina-panoma-classic'] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of attributed products' }),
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
    .output(
      z.object({
        code: z
          .string()
          .meta({ description: 'ISO 4217 compliant display currency code', examples: ['EUR'] }),
      }),
    ),
  postEcommerceConfigDisplayCurrency: oc
    .route({
      method: 'POST',
      path: '/ecommerce/config/displayCurrency',
      tags: ['Ecommerce'],
      summary: 'Set the ISO 4217 compliant display currency code for your Brevo account',
      description:
        'Set or update the ISO 4217 display currency code for your Brevo ecommerce account. This currency determines how monetary values are displayed in the ecommerce dashboard and reports. The provided currency code must be a valid ISO 4217 code; invalid codes result in a `422` error. Returns a `403` error if ecommerce is not activated on the account.',
    })
    .input(
      z.object({
        code: z
          .string()
          .meta({ description: 'ISO 4217 compliant display currency code', examples: ['EUR'] }),
      }),
    )
    .output(
      z.object({
        code: z
          .string()
          .meta({ description: 'ISO 4217 compliant display currency code', examples: ['EUR'] }),
      }),
    ),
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        secondarySortByModifiedAt: z.stringbool().default(false).exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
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
      z.object({
        historical: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Defines whether you want your orders to be considered as live data or as historical data (import of past data, synchronising data). True: orders will not trigger any automation workflows. False: orders will trigger workflows as usual.',
            examples: [true],
          })
          .exactOptional(),
        notifyUrl: z
          .string()
          .meta({
            description: 'Webhook URL to receive the status of the batch request',
            examples: ['https://en.wikipedia.org/wiki/Webhook'],
          })
          .exactOptional(),
        orders: z.array(OrderSchema).meta({ description: 'array of order objects' }),
      }),
    )
    .output(
      z.object({
        batchId: z.number().meta({ description: 'Batch ID of the request', examples: ['1'] }),
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of orders', examples: [17655] })
          .exactOptional(),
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
      z.object({
        cart: CartSchema,
        configuration: ConfigurationSchema.exactOptional(),
        contactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Brevo ID of the contact requested to pay.\n', examples: [43] }),
        description: z
          .string()
          .meta({
            description: 'Description of payment request.\n',
            examples: ['Shipping Cost for sending bottles to NYC'],
          })
          .exactOptional(),
        notification: NotificationSchema.exactOptional(),
        reference: z
          .string()
          .meta({
            description: 'Reference of the payment request, it will appear on the payment page.\n',
            examples: ['Invoice #INV0001'],
          }),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the object created', examples: [122] }),
        url: z
          .string()
          .meta({
            description: 'URL of the payment request created',
            examples: ['https://pay.brevo.com/payment/6d4ec0b2b48ef803df4103ve'],
          })
          .exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        cart: CartSchema,
        configuration: ConfigurationSchema.exactOptional(),
        contactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Brevo ID of the contact requested to pay.\n', examples: [43] })
          .exactOptional(),
        notification: NotificationSchema,
        numberOfRemindersSent: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'number of reminders sent.\n', examples: [5] })
          .exactOptional(),
        reference: z
          .string()
          .meta({
            description: 'Reference of the payment request, it will appear on the payment page.\n',
            examples: ['Invoice #INV0001\n'],
          }),
        status: z
          .enum(['created', 'sent', 'reminderSent', 'paid'])
          .meta({ description: 'Status of the payment request.', examples: ['paid'] }),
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
    .input(z.object({ id: z.uuid() })),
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        name: z.string().exactOptional(),
        'price[lte]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price[gte]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price[lt]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price[gt]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price[eq]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price[ne]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'alternativePrice[lte]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'alternativePrice[gte]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'alternativePrice[lt]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'alternativePrice[gt]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'alternativePrice[eq]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'alternativePrice[ne]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        categories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
        sortByField: z.enum(['created_at', 'name', 'price', 'id']).exactOptional(),
        isDeleted: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of products', examples: [17655] }),
        products: z.array(GetProductDetailsSchema),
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
      z.object({
        brand: z
          .string()
          .max(128)
          .meta({ description: 'Brand of the product', examples: ['Adidas'] })
          .exactOptional(),
        categories: z
          .array(z.string())
          .meta({ description: 'Category ID-s of the product' })
          .exactOptional(),
        deletedAt: z
          .string()
          .meta({
            description:
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
            examples: ['2017-05-12T12:30:00Z'],
          })
          .exactOptional(),
        description: z
          .string()
          .max(3000)
          .meta({ description: 'Description of the product', examples: ['Shoes for sports'] })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Product ID for which you requested the details',
            examples: ['P11'],
          }),
        imageUrl: z
          .string()
          .meta({
            description: 'Absolute URL to the cover image of the product',
            examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'],
          })
          .exactOptional(),
        isDeleted: z
          .boolean()
          .meta({ description: "product deleted from the shop's database", examples: [true] })
          .exactOptional(),
        metaInfo: z
          .record(z.string(), z.xor([z.string(), z.int()]))
          .meta({
            description:
              'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
            examples: [{ brand: 'addidas', description: 'Shoes for sports' }],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
            examples: ['Iphone 11'],
          }),
        parentId: z
          .string()
          .meta({ description: 'Parent product id of the product' })
          .exactOptional(),
        price: z.float32().meta({ description: 'Price of the product' }).exactOptional(),
        alternativePrice: z
          .float32()
          .meta({ description: 'Alternative price of the product' })
          .exactOptional(),
        sku: z.string().meta({ description: 'Product identifier from the shop' }).exactOptional(),
        stock: z
          .number()
          .meta({
            description: "Current stock value of the product from the shop's database",
            examples: [100],
          })
          .exactOptional(),
        updateEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Facilitate to update the existing product in the same request (updateEnabled = true)',
            examples: [false],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'URL to the product',
            examples: ['http://mydomain.com/product/electronics/product1'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .string()
          .meta({
            description: 'ID of the product when a new product is created',
            examples: ['P11'],
          })
          .exactOptional(),
      }),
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
      z.object({
        products: z
          .array(
            z.object({
              brand: z
                .string()
                .max(128)
                .meta({ description: 'Brand of the product', examples: ['Adidas'] })
                .exactOptional(),
              categories: z
                .array(z.string())
                .meta({ description: 'Category ID-s of the product' })
                .exactOptional(),
              deletedAt: z
                .string()
                .meta({
                  description:
                    "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
                  examples: ['2017-05-12T12:30:00Z'],
                })
                .exactOptional(),
              description: z
                .string()
                .max(3000)
                .meta({ description: 'Description of the product', examples: ['Shoes for sports'] })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'Product ID for which you requested the details',
                  examples: ['P11'],
                }),
              imageUrl: z
                .string()
                .meta({
                  description: 'Absolute URL to the cover image of the product',
                  examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'],
                })
                .exactOptional(),
              isDeleted: z
                .boolean()
                .meta({ description: "product deleted from the shop's database", examples: [true] })
                .exactOptional(),
              metaInfo: z
                .record(z.string(), z.xor([z.string(), z.int()]))
                .meta({
                  description:
                    'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
                  examples: [{ brand: 'addidas', description: 'Shoes for sports' }],
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
                  examples: ['Iphone 11'],
                }),
              parentId: z
                .string()
                .meta({ description: 'Parent product id of the product' })
                .exactOptional(),
              price: z.float32().meta({ description: 'Price of the product' }).exactOptional(),
              alternativePrice: z
                .float32()
                .meta({ description: 'Alternative price of the product' })
                .exactOptional(),
              sku: z
                .string()
                .meta({ description: 'Product identifier from the shop' })
                .exactOptional(),
              stock: z
                .number()
                .meta({
                  description: "Current stock value of the product from the shop's database",
                  examples: [100],
                })
                .exactOptional(),
              url: z
                .string()
                .meta({
                  description: 'URL to the product',
                  examples: ['http://mydomain.com/product/electronics/product1'],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'array of products objects' }),
        updateEnabled: z
          .boolean()
          .meta({
            description:
              'Facilitate to update the existing products in the same request (updateEnabled = true)',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        createdCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of the new created products', examples: [7] })
          .exactOptional(),
        updatedCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of the existing products updated', examples: [5] })
          .exactOptional(),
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
    .input(z.object({ id: z.string() }))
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
      z.object({
        id: z.string(),
        type: z.literal('back_in_stock'),
        contactIdentifiers: z
          .object({
            email: z
              .email()
              .meta({ description: 'Email address of the contact', examples: ['elly@example.com'] })
              .exactOptional(),
            ext_id: z
              .string()
              .meta({ description: 'Contact ID in your system', examples: ['ExternalId'] })
              .exactOptional(),
            sms: z
              .string()
              .meta({ description: 'Sms of the contact', examples: ['+91xxxxxxxxxx'] })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        contact_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
        event_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        object_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(100)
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
      z.object({
        contact_properties: z
          .record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
          .meta({
            description:
              'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
            examples: [{ AGE: 32, GENDER: 'FEMALE' }],
          })
          .exactOptional(),
        event_date: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'ISO 8601 timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
            examples: ['2024-02-06T20:59:23.383Z'],
          })
          .exactOptional(),
        event_name: z
          .string()
          .max(255)
          .meta({
            description:
              'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters; only alphanumeric characters, hyphens (-), and underscores (_) are allowed.',
            examples: ['video_played'],
          }),
        event_properties: z
          .record(
            z.string(),
            z.union([z.string(), z.number(), z.boolean(), z.object({}), z.array(z.any())]),
          )
          .meta({
            description:
              'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field types are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50KB.',
            examples: [
              {
                autoplayed: false,
                duration: 142,
                upload_date: '2023-11-24T12:09:10+01:00',
                video_description: 'Create your free account today!',
                video_title: 'Brevo — The most approachable CRM suite',
              },
            ],
          })
          .exactOptional(),
        identifiers: z
          .looseObject({
            contact_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
                examples: [211],
              })
              .exactOptional(),
            email_id: z
              .string()
              .meta({
                description: 'Email Id associated with the event',
                examples: ['jane.doe@example.com'],
              })
              .exactOptional(),
            ext_id: z
              .string()
              .meta({ description: 'ext_id associated with the event', examples: ['abc123'] })
              .exactOptional(),
            landline_number_id: z
              .string()
              .meta({
                description: 'landline_number associated with the event',
                examples: ['+91xxxxxxxxxx'],
              })
              .exactOptional(),
            phone_id: z
              .string()
              .meta({ description: 'SMS associated with the event', examples: ['+91xxxxxxxxxx'] })
              .exactOptional(),
            whatsapp_id: z
              .string()
              .meta({
                description: 'whatsapp associated with the event',
                examples: ['+91xxxxxxxxxx'],
              })
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 1)
          .meta({
            description:
              'Identifies the contact associated with the event. At least one identifier is required.',
          }),
        object: z
          .object({
            identifiers: z
              .object({
                ext_id: z
                  .string()
                  .meta({ description: 'External object ID', examples: ['sub-59374-linwn'] })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({ description: 'Internal object ID', examples: ['178140'] })
                  .exactOptional(),
              })
              .meta({ description: 'Identifiers for the object.' })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description: 'Type of object (e.g., subscription, vehicle, etc.)',
                examples: ['subscription'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
          })
          .exactOptional(),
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
      z.object({
        events: z.array(
          z.object({
            contact_properties: z
              .record(z.string(), z.union([z.string(), z.int()]))
              .meta({
                description:
                  'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
                examples: [{ AGE: 32, GENDER: 'FEMALE' }],
              })
              .exactOptional(),
            event_date: z
              .string()
              .meta({
                description:
                  'Timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
                examples: ['2024-02-06T20:59:23.383Z'],
              })
              .exactOptional(),
            event_name: z
              .string()
              .meta({
                description:
                  'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters, alphanumerical characters and - _ only.',
                examples: ['order_created'],
              }),
            event_properties: z
              .record(z.string(), z.union([z.string(), z.int(), z.object({}), z.array(z.any())]))
              .meta({
                description:
                  'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field type are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50Kb.',
                examples: [
                  {
                    autoplayed: false,
                    duration: 142,
                    upload_date: '2023-11-24T12:09:10+01:00',
                    video_description: 'Create your free account today!',
                    video_title: 'Brevo — The most approachable CRM suite',
                  },
                ],
              })
              .exactOptional(),
            identifiers: z
              .looseObject({
                contact_id: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description:
                      'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
                    examples: [211],
                  })
                  .exactOptional(),
                email_id: z
                  .string()
                  .meta({
                    description: 'Email Id associated with the event',
                    examples: ['jane.doe@example.com'],
                  })
                  .exactOptional(),
                ext_id: z
                  .string()
                  .meta({ description: 'ext_id associated with the event', examples: ['abc123'] })
                  .exactOptional(),
                landline_number_id: z
                  .string()
                  .meta({
                    description: 'landline_number associated with the event',
                    examples: ['+91xxxxxxxxxx'],
                  })
                  .exactOptional(),
                phone_id: z
                  .string()
                  .meta({
                    description: 'SMS associated with the event',
                    examples: ['+91xxxxxxxxxx'],
                  })
                  .exactOptional(),
                whatsapp_id: z
                  .string()
                  .meta({
                    description: 'whatsapp associated with the event',
                    examples: ['+91xxxxxxxxxx'],
                  })
                  .exactOptional(),
              })
              .refine((val) => Object.keys(val).length >= 1)
              .meta({
                description:
                  'Identifies the contact associated with the event. At least one identifier is required.',
              }),
            object: z
              .object({
                identifiers: z
                  .object({
                    ext_id: z
                      .string()
                      .meta({ description: 'External object ID', examples: ['sub-59374-linwn'] })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ description: 'Internal object ID', examples: ['178140'] })
                      .exactOptional(),
                  })
                  .meta({ description: 'Identifiers for the object.' })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description: 'Type of object (e.g., subscription, vehicle, etc.)',
                    examples: ['subscription'],
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
              })
              .exactOptional(),
          }),
        ),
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
      z.object({
        sender: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(500n)).default(100n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        events: z
          .array(
            z.object({
              date: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date when email was received on SMTP relay' }),
              recipient: z.email().meta({ description: 'Recipient’s email address' }),
              sender: z.email().meta({ description: 'Sender’s email address' }),
              uuid: z
                .uuid()
                .meta({ description: 'UUID that can be used to fetch additional data' }),
            }),
          )
          .exactOptional(),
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
    .input(z.object({ uuid: z.string() }))
    .output(
      z.object({
        attachments: z
          .array(
            z.object({
              contentId: z
                .string()
                .meta({ description: 'value of the Content-ID header of the attachment.' })
                .exactOptional(),
              contentLength: z
                .int()
                .meta({ description: 'size of the attachment in bytes' })
                .exactOptional(),
              contentType: z
                .string()
                .meta({ description: 'value of the Content-Type header of the attachment' })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    'filename specified in the Content-Disposition header of the attachment',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'List of attachments of the email. This will be present only after the processing is done.',
          })
          .exactOptional(),
        deliveredAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'Date when email was delivered successfully to the client’s webhook',
          })
          .exactOptional(),
        logs: z
          .array(
            z.object({
              date: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date of the event' })
                .exactOptional(),
              type: z
                .enum(['received', 'processed', 'webhookFailed', 'webhookDelivered'])
                .meta({ description: 'Type of the event' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'List of events/logs that describe the lifecycle of the email on the Brevo platform',
          })
          .exactOptional(),
        messageId: z
          .string()
          .meta({
            description:
              'Value of the Message-ID header. This will be present only after the processing is done.',
          })
          .exactOptional(),
        receivedAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Date when email was received on SMTP relay',
            examples: ['2019-05-25T11:53:26Z'],
          })
          .exactOptional(),
        recipient: z.email().meta({ description: 'Recipient’s email address' }).exactOptional(),
        sender: z.email().meta({ description: 'Sender’s email address' }).exactOptional(),
        subject: z
          .string()
          .meta({
            description:
              'Value of the Subject header. This will be present only after the processing is done.',
          })
          .exactOptional(),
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
    .input(z.object({ downloadToken: z.string() })),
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
      z.object({
        pid: z.uuid(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        sortField: z.literal('createdAt').exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        contactId: z.coerce.bigint().pipe(z.int64().min(1n)),
        balanceDefinitionId: z.uuid(),
        includeInternal: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          count: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Total number of active balances.' })
            .exactOptional(),
          loyaltyProgramId: z
            .uuid()
            .meta({ description: 'Unique identifier of the loyalty program.' })
            .exactOptional(),
          contactId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Unique identifier of the contact.' })
            .exactOptional(),
          balanceDefinitionId: z
            .uuid()
            .meta({ description: 'Unique identifier of the balance definition.' })
            .exactOptional(),
          activeBalances: z
            .array(
              z.object({
                id: z
                  .uuid()
                  .meta({ description: 'Unique identifier of the balance entry.' })
                  .exactOptional(),
                amount: z
                  .float32()
                  .meta({ description: 'Current balance amount.' })
                  .exactOptional(),
                createdAt: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Timestamp when the balance was created.' })
                  .exactOptional(),
                expiresAt: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Timestamp when the balance expires (if applicable).' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'List of active balances.' })
            .exactOptional(),
        })
        .meta({
          description: 'Active balance response for a specific contact and balance definition.',
        }),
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
      z.object({
        pid: z.uuid(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(200)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        sortField: z
          .enum(['name', 'created_at', 'updated_at'])
          .default('updated_at')
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        version: z.enum(['active', 'draft']).default('draft').exactOptional(),
      }),
    )
    .output(
      z.object({
        items: z
          .array(BalanceDefinitionSchema)
          .meta({ description: 'list of balance definitions' })
          .exactOptional(),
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
      z.object({
        pid: z.uuid(),
        balanceAvailabilityDurationModifier: z
          .enum(['noModification', 'startOfPeriod', 'endOfPeriod'])
          .meta({ description: 'Defines when the balance expires within the selected duration.' })
          .exactOptional(),
        balanceAvailabilityDurationUnit: z
          .enum(['day', 'week', 'month', 'year'])
          .meta({ description: 'Unit of time for balance validity.' })
          .exactOptional(),
        balanceAvailabilityDurationValue: z
          .int()
          .meta({ description: 'Number of time units before the balance expires.' })
          .exactOptional(),
        balanceExpirationDate: z.iso
          .date()
          .meta({
            description:
              'Fixed expiration date (`dd/mm` format) as an alternative to duration-based expiry.',
          })
          .exactOptional(),
        balanceOptionAmountOvertakingStrategy: z
          .enum(['strict', 'partial'])
          .meta({
            description: 'Defines whether partial credit is allowed when reaching max balance.',
          })
          .exactOptional(),
        balanceOptionCreditRounding: z
          .enum(['lower', 'upper', 'natural'])
          .meta({ description: 'Defines rounding strategy for credit transactions.' })
          .exactOptional(),
        balanceOptionDebitRounding: z
          .enum(['lower', 'upper', 'natural'])
          .meta({ description: 'Defines rounding strategy for debit transactions.' })
          .exactOptional(),
        description: z
          .string()
          .max(256)
          .meta({ description: 'Short description of the balance definition.' })
          .exactOptional(),
        imageRef: z
          .string()
          .meta({ description: 'URL of an optional image reference.' })
          .exactOptional(),
        maxAmount: z
          .number()
          .meta({ description: 'Maximum allowable balance amount.' })
          .exactOptional(),
        maxCreditAmountLimit: z
          .number()
          .meta({ description: 'Maximum credit allowed per operation.' })
          .exactOptional(),
        maxDebitAmountLimit: z
          .number()
          .meta({ description: 'Maximum debit allowed per operation.' })
          .exactOptional(),
        meta: z
          .looseObject({
            isInternal: z
              .boolean()
              .meta({ description: 'Indicates whether the balance definition is internal.' })
              .exactOptional(),
          })
          .meta({
            description: 'Additional metadata for the balance definition.',
            examples: [{ isInternal: true }],
          })
          .exactOptional(),
        minAmount: z
          .number()
          .meta({ description: 'Minimum allowable balance amount.' })
          .exactOptional(),
        name: z.string().max(128).meta({ description: 'Name of the balance definition.' }),
        unit: z
          .enum([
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
          ])
          .meta({ description: 'Unit of balance measurement.' }),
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
      z.object({
        pid: z.uuid(),
        bdid: z.uuid(),
        version: z.enum(['active', 'draft']).default('draft').exactOptional(),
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
      z.object({
        pid: z.uuid(),
        bdid: z.uuid(),
        balanceAvailabilityDurationModifier: z
          .enum(['noModification', 'startOfPeriod', 'endOfPeriod'])
          .meta({ description: 'Defines when the balance expires within the selected duration.' })
          .exactOptional(),
        balanceAvailabilityDurationUnit: z
          .enum(['day', 'week', 'month', 'year'])
          .meta({ description: 'Unit of time for balance validity.' })
          .exactOptional(),
        balanceAvailabilityDurationValue: z
          .int()
          .meta({ description: 'Number of time units before the balance expires.' })
          .exactOptional(),
        balanceExpirationDate: z
          .string()
          .meta({ description: 'Expiration date (`dd/mm` format) or empty if not applicable.' })
          .exactOptional(),
        balanceOptionAmountOvertakingStrategy: z
          .enum(['strict', 'partial'])
          .meta({
            description: 'Defines whether partial credit is allowed when reaching max balance.',
          })
          .exactOptional(),
        balanceOptionCreditRounding: z
          .enum(['lower', 'upper', 'natural'])
          .meta({ description: 'Rounding strategy for credit transactions.' })
          .exactOptional(),
        balanceOptionDebitRounding: z
          .enum(['lower', 'upper', 'natural'])
          .meta({ description: 'Rounding strategy for debit transactions.' })
          .exactOptional(),
        description: z
          .string()
          .max(256)
          .meta({ description: 'Short description of the balance definition.' })
          .exactOptional(),
        imageRef: z
          .string()
          .meta({ description: 'URL of an optional image reference.' })
          .exactOptional(),
        maxAmount: z
          .number()
          .meta({ description: 'Maximum allowable balance amount.' })
          .exactOptional(),
        maxCreditAmountLimit: z
          .number()
          .meta({ description: 'Maximum credit allowed per operation.' })
          .exactOptional(),
        maxDebitAmountLimit: z
          .number()
          .meta({ description: 'Maximum debit allowed per operation.' })
          .exactOptional(),
        meta: z
          .looseObject({
            isInternal: z
              .boolean()
              .meta({ description: 'Indicates whether the balance definition is internal.' })
              .exactOptional(),
          })
          .meta({
            description: 'Optional metadata for the balance definition.',
            examples: [{ isInternal: true }],
          })
          .exactOptional(),
        minAmount: z
          .number()
          .meta({ description: 'Minimum allowable balance amount.' })
          .exactOptional(),
        name: z.string().max(128).meta({ description: 'Name of the balance definition.' }),
        unit: z
          .enum([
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
          ])
          .meta({ description: 'Unit of balance measurement.' }),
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
    .input(z.object({ pid: z.uuid(), bdid: z.uuid() })),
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
      z.object({
        pid: z.uuid(),
        bdid: z.uuid(),
        constraintType: z
          .enum(['transaction', 'amount'])
          .meta({
            description: 'Defines whether the limit applies to transaction count or amount.',
          }),
        durationUnit: z
          .enum(['day', 'week', 'month', 'year'])
          .meta({ description: 'Unit of time for which the limit is applicable.' }),
        durationValue: z.int().meta({ description: 'Number of time units for the balance limit.' }),
        slidingSchedule: z
          .boolean()
          .meta({ description: 'Determines if the limit resets on a rolling schedule.' })
          .exactOptional(),
        transactionType: z
          .enum(['credit', 'debit'])
          .meta({
            description: 'Specifies whether the limit applies to credit or debit transactions.',
          }),
        value: z
          .int()
          .meta({ description: 'Maximum allowed value for the specified constraint type.' }),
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
      z.object({
        pid: z.uuid(),
        bdid: z.uuid(),
        blid: z.uuid(),
        version: z.enum(['active', 'draft']).default('draft').exactOptional(),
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
      z.object({
        pid: z.uuid(),
        bdid: z.uuid(),
        blid: z.uuid(),
        constraintType: z
          .enum(['transaction', 'amount'])
          .meta({
            description: 'Defines whether the limit applies to transaction count or amount.',
          }),
        durationUnit: z
          .enum(['day', 'week', 'month', 'year'])
          .meta({ description: 'Unit of time for which the limit is applicable.' }),
        durationValue: z.int().meta({ description: 'Number of time units for the balance limit.' }),
        slidingSchedule: z
          .boolean()
          .meta({ description: 'Determines if the limit resets on a rolling schedule.' })
          .exactOptional(),
        transactionType: z
          .enum(['credit', 'debit'])
          .meta({
            description: 'Specifies whether the limit applies to credit or debit transactions.',
          }),
        value: z
          .int()
          .meta({ description: 'Maximum allowed value for the specified constraint type.' }),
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
    .input(z.object({ pid: z.uuid(), bdid: z.uuid(), blid: z.uuid() })),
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
      z.object({
        pid: z.uuid(),
        includeInternal: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        sortField: z.enum(['updatedAt', 'value']).exactOptional(),
        balanceDefinitionId: z.uuid(),
      }),
    )
    .output(
      z.object({
        balanceDefinitionId: z.string().exactOptional(),
        balances: z
          .array(
            z.object({
              contactId: z.int().exactOptional(),
              loyaltySubscriptionId: z.string().exactOptional(),
              updatedAt: z.string().exactOptional(),
              value: z.number().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        loyaltyProgramId: z.string().exactOptional(),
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
      z.object({
        pid: z.uuid(),
        amount: z.number().meta({ description: 'Order amount (must be non-zero).' }),
        balanceDefinitionId: z
          .string()
          .meta({ description: 'Unique identifier (UUID) of the associated balance definition.' }),
        contactId: z
          .int()
          .min(1)
          .meta({
            description: 'Unique identifier of the contact placing the order (must be ≥ 1).',
          }),
        dueAt: z
          .string()
          .meta({ description: 'RFC3339 timestamp specifying when the order is due.' }),
        expiresAt: z
          .string()
          .meta({ description: 'Optional RFC3339 timestamp defining order expiration.' })
          .exactOptional(),
        meta: z
          .any()
          .meta({ description: 'Optional metadata associated with the order.' })
          .exactOptional(),
        source: z
          .enum(['engine', 'user'])
          .meta({ description: 'Specifies the origin of the order.' }),
      }),
    )
    .output(
      z
        .object({
          amount: z.number().meta({ description: 'Order amount (must not be zero).' }),
          balanceDefinitionId: z
            .string()
            .meta({
              description:
                'Optional unique identifier (UUID) of the associated balance definition.',
            })
            .exactOptional(),
          contactId: z
            .int()
            .min(1)
            .meta({
              description: 'Unique identifier of the contact placing the order (must be ≥ 1).',
            }),
          createdAt: z
            .string()
            .meta({ description: 'RFC3339 timestamp indicating when the order was created.' }),
          dueAt: z
            .string()
            .meta({
              description: 'RFC3339 timestamp specifying when the order is due in the future.',
            }),
          expiresAt: z
            .string()
            .meta({
              description: 'Optional RFC3339 timestamp defining order expiration in the future.',
            })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'Unique identifier for the balance order.' })
            .exactOptional(),
          loyaltyProgramId: z
            .string()
            .meta({
              description: 'Unique identifier of the loyalty program associated with the order.',
            }),
          meta: z
            .any()
            .meta({ description: 'Optional metadata associated with the order.' })
            .exactOptional(),
          processedAt: z
            .string()
            .meta({
              description: 'Optional RFC3339 timestamp indicating when the order was processed.',
            })
            .exactOptional(),
          transactionid: z
            .string()
            .meta({ description: 'Optional reference to the associated transaction ID.' })
            .exactOptional(),
          updatedAt: z
            .string()
            .meta({ description: 'RFC3339 timestamp indicating the last update to the order.' }),
        })
        .meta({
          description:
            'Represents an order linked to a balance definition, including amount, due date, and transaction details.',
        }),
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
      z.object({ cid: z.string(), pid: z.uuid(), includeInternal: z.stringbool().exactOptional() }),
    )
    .output(
      z.object({
        loyaltyProgramId: z
          .uuid()
          .meta({ description: 'Unique identifier of the loyalty program.' })
          .exactOptional(),
        contactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unique identifier of the contact.' })
          .exactOptional(),
        balance: z
          .array(
            z.object({
              balanceDefinitionId: z
                .uuid()
                .meta({ description: 'Balance definition ID.' })
                .exactOptional(),
              value: z
                .float32()
                .meta({ description: 'Aggregate balance value for this definition.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Aggregate balance per balance definition.' })
          .exactOptional(),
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
      z.object({
        pid: z.uuid(),
        cid: z.uuid(),
        balanceDefinitionId: z
          .string()
          .meta({
            description:
              'Unique identifier (UUID) of the balance definition associated with the new balance.',
          }),
      }),
    )
    .output(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the balance.' }).exactOptional(),
        amount: z
          .float32()
          .meta({ description: 'The current amount available in the balance.' })
          .exactOptional(),
        loyaltyProgramId: z.uuid().meta({ description: 'Loyalty program ID.' }).exactOptional(),
        organizationId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Organization ID.' })
          .exactOptional(),
        contactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Contact ID.' })
          .exactOptional(),
        balanceDefinitionId: z
          .uuid()
          .meta({ description: 'Balance definition ID.' })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp of when the balance was created.' })
          .exactOptional(),
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Expiration timestamp of the balance.' })
          .exactOptional(),
        consumedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp of when the balance was last consumed.' })
          .exactOptional(),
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
      z.object({
        pid: z.uuid(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        sortField: z.literal('createdAt').default('createdAt').exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        contactId: z.coerce.bigint().pipe(z.int64().min(1n)),
        balanceDefinitionId: z.uuid(),
        status: z.enum(['draft', 'completed', 'rejected', 'cancelled', 'expired']).exactOptional(),
        transactionType: z.enum(['credit', 'debit']).exactOptional(),
        loyaltySubscriptionId: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          balanceDefinitionId: z
            .string()
            .meta({ description: 'Unique identifier of the associated balance definition.' })
            .exactOptional(),
          contactId: z
            .int()
            .meta({ description: 'Unique identifier of the contact related to the transactions.' })
            .exactOptional(),
          count: z
            .int()
            .meta({ description: 'Total number of transactions in the history.' })
            .exactOptional(),
          loyaltyProgramId: z
            .string()
            .meta({ description: 'Unique identifier of the associated loyalty program.' })
            .exactOptional(),
          transactionHistory: z
            .array(
              z
                .object({
                  amount: z
                    .float32()
                    .meta({ description: 'The transaction amount.' })
                    .exactOptional(),
                  transactionType: z
                    .enum(['credit', 'debit'])
                    .meta({ description: 'The type of the transaction.' })
                    .exactOptional(),
                  balanceExpirationDate: z
                    .string()
                    .meta({
                      description:
                        'Expiration date of the balance associated with this transaction.',
                    })
                    .exactOptional(),
                  cancelledAt: z
                    .string()
                    .meta({
                      description: 'Timestamp when the transaction was canceled, if applicable.',
                    })
                    .exactOptional(),
                  completedAt: z
                    .string()
                    .meta({
                      description: 'Timestamp when the transaction was successfully completed.',
                    })
                    .exactOptional(),
                  createdAt: z
                    .string()
                    .meta({ description: 'Timestamp when the transaction was initiated.' })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ description: 'Unique identifier of the transaction.' })
                    .exactOptional(),
                  meta: z
                    .any()
                    .meta({ description: 'Optional metadata associated with the transaction.' })
                    .exactOptional(),
                  rejectReason: z
                    .string()
                    .meta({ description: 'Reason for rejection, if the transaction was declined.' })
                    .exactOptional(),
                  rejectedAt: z
                    .string()
                    .meta({ description: 'Timestamp when the transaction was rejected.' })
                    .exactOptional(),
                  status: z
                    .string()
                    .meta({
                      description:
                        'Current status of the transaction (e.g., pending, completed, rejected).',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Represents a record of a past transaction, including status and key timestamps.',
                }),
            )
            .meta({ description: 'List of past transactions associated with the balance.' })
            .exactOptional(),
        })
        .meta({
          description:
            'Response containing transaction history details for a specific balance and contact.',
        }),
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
      z.object({
        pid: z.uuid(),
        amount: z
          .number()
          .meta({
            description:
              'Transaction amount. A positive value creates a credit transaction and a negative value creates a debit transaction (unless transactionType is explicitly provided).',
          }),
        transactionType: z
          .enum(['credit', 'debit'])
          .meta({
            description:
              'Explicit transaction type. If not provided, the type is inferred from the sign of the amount (positive = credit, negative = debit).',
          })
          .exactOptional(),
        balanceDefinitionId: z
          .uuid()
          .meta({ description: 'Unique identifier (UUID) of the associated balance definition.' }),
        contactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({
            description:
              'Unique identifier of the contact involved in the transaction. Required unless `LoyaltySubscriptionId` is provided.',
          })
          .exactOptional(),
        LoyaltySubscriptionId: z
          .string()
          .meta({
            description:
              'Unique identifier for the loyalty subscription. Required unless `contactId` is provided.',
          })
          .exactOptional(),
        meta: z
          .any()
          .meta({ description: 'Optional metadata associated with the transaction.' })
          .exactOptional(),
        ttl: z
          .int()
          .min(10)
          .meta({
            description:
              'Time-to-live for the transaction in seconds. Must be at least 10 seconds if provided.',
          })
          .exactOptional(),
        eventTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Timestamp specifying when the transaction event occurred (ISO 8601 / RFC 3339 format).',
          })
          .exactOptional(),
        autoComplete: z
          .boolean()
          .meta({ description: 'Whether the transaction should be automatically completed.' })
          .exactOptional(),
        balanceExpiryInMinutes: z
          .int()
          .min(1)
          .meta({
            description:
              'Expiry time for the balance in minutes. Must be greater than 0 if provided. Only applicable when autoComplete is true.',
          })
          .exactOptional(),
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
    .input(z.object({ pid: z.uuid(), tid: z.uuid() }))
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
    .input(z.object({ pid: z.uuid(), tid: z.uuid() }))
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
        sort_field: z.enum(['name', 'created_at', 'updated_at']).exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
      }),
    )
    .output(
      z.object({
        items: z
          .array(LoyaltyProgramSchema)
          .meta({ description: 'Loyalty Program list' })
          .exactOptional(),
      }),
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
      z.object({
        description: z
          .string()
          .max(256)
          .meta({ description: 'Optional description of the loyalty program (max 256 chars).' })
          .exactOptional(),
        documentId: z
          .string()
          .meta({ description: 'Optional unique document ID.' })
          .exactOptional(),
        meta: z
          .record(z.string(), z.any())
          .meta({ description: 'Optional metadata related to the loyalty program.' })
          .exactOptional(),
        name: z
          .string()
          .max(128)
          .meta({ description: 'Required name of the loyalty program (max 128 chars).' }),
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
    .input(z.object({ pid: z.uuid() }))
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
      z.object({
        pid: z.uuid(),
        description: z
          .string()
          .meta({ description: 'Loyalty Program description' })
          .exactOptional(),
        meta: z.object({}).meta({ description: 'Loyalty Program meta data' }).exactOptional(),
        name: z.string().meta({ description: 'Loyalty Program name' }),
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
    .input(z.object({ pid: z.uuid() })),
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
      z.object({
        pid: z.uuid(),
        description: z
          .string()
          .meta({ description: 'Loyalty Program description' })
          .exactOptional(),
        meta: z.object({}).meta({ description: 'Loyalty Program meta data' }).exactOptional(),
        name: z.string().meta({ description: 'Loyalty Program name' }).exactOptional(),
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
      z.object({
        pid: z.uuid(),
        contactId: z.string().exactOptional(),
        params: z.string().exactOptional(),
        loyaltySubscriptionId: z.string().exactOptional(),
        includeInternal: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        balance: z
          .object({
            balances: z
              .array(
                z.object({
                  balanceDefinitionId: z
                    .string()
                    .meta({ description: 'Unique identifier for the balance definition).' })
                    .exactOptional(),
                  balanceDefinitionName: z
                    .string()
                    .meta({ description: 'Name of the balance definition.' })
                    .exactOptional(),
                  value: z
                    .number()
                    .meta({ description: 'The amount of the balance.' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'List of balance details associated with the contact.' })
              .exactOptional(),
            contactId: z
              .int()
              .meta({ description: 'Unique identifier of the contact.' })
              .exactOptional(),
            loyaltyProgramId: z
              .string()
              .meta({ description: 'Unique identifier of the loyalty program.' })
              .exactOptional(),
          })
          .meta({ description: 'Balance details for the subscription.' })
          .exactOptional(),
        loyaltyProgramName: z
          .string()
          .meta({ description: 'Name of the loyalty program.' })
          .exactOptional(),
        members: z
          .array(
            z.object({
              createdAt: z
                .string()
                .meta({ description: 'Timestamp when the member was created.' })
                .exactOptional(),
              memberContactId: z
                .int()
                .meta({ description: 'Unique identifier of the member.' })
                .exactOptional(),
              updatedAt: z
                .string()
                .meta({ description: 'Timestamp when the member was last updated.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of members associated with the subscription.' })
          .exactOptional(),
        membership: z
          .object({
            createdAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Timestamp when the subscription was created.' })
              .exactOptional(),
            loyaltySubscriptionId: z
              .string()
              .meta({ description: 'Unique identifier of the loyalty subscription.' })
              .exactOptional(),
            updatedAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Timestamp when the subscription was last updated.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Membership details of the subscription. Returned when the subscription could be resolved from the provided `contactId` or `loyaltySubscriptionId`.',
          })
          .exactOptional(),
        reward: z
          .array(
            z.object({
              code: z
                .string()
                .meta({ description: 'Reward code assigned to the contact.' })
                .exactOptional(),
              contactId: z
                .int()
                .meta({ description: 'Unique identifier of the contact.' })
                .exactOptional(),
              createdAt: z
                .string()
                .meta({ description: 'Timestamp when the reward was created.' })
                .exactOptional(),
              expirationDate: z
                .string()
                .meta({ description: 'Expiration date of the reward.' })
                .exactOptional(),
              id: z
                .string()
                .meta({ description: 'Unique identifier of the reward.' })
                .exactOptional(),
              loyaltyProgramId: z
                .string()
                .meta({ description: 'Unique identifier of the loyalty program.' })
                .exactOptional(),
              meta: z
                .record(z.string(), z.any())
                .meta({ description: 'Additional metadata related to the reward.' })
                .exactOptional(),
              publicDescription: z
                .string()
                .meta({
                  description:
                    'Customer-facing description of the reward, as configured on the reward definition.',
                })
                .exactOptional(),
              rewardId: z
                .string()
                .meta({ description: 'Unique identifier of the reward definition.' })
                .exactOptional(),
              rewardName: z
                .string()
                .meta({
                  description:
                    'Customer-facing name of the reward. Falls back to the internal reward name when no public name is set.',
                })
                .exactOptional(),
              unit: z
                .enum([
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
                ])
                .meta({
                  description:
                    "Unit the reward's value is expressed in — one of the currency codes listed below, or PERCENT. Omitted when the reward has no unit (e.g. free-product rewards).",
                })
                .exactOptional(),
              updatedAt: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Timestamp when the reward was last updated.' })
                .exactOptional(),
              validFrom: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date from which the voucher becomes valid.' })
                .exactOptional(),
              value: z
                .number()
                .meta({
                  description:
                    "The value recorded when this reward was attributed to the contact — a snapshot, not necessarily the reward's current configured value. Omitted when not set.",
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of rewards associated with the subscription.' })
          .exactOptional(),
        tier: z
          .array(
            z.object({
              contactId: z
                .int()
                .meta({ description: 'Unique identifier of the contact.' })
                .exactOptional(),
              createdAt: z
                .string()
                .meta({ description: 'Timestamp when the tier was assigned.' })
                .exactOptional(),
              groupId: z
                .string()
                .meta({ description: 'Unique identifier of the group associated with the tier.' })
                .exactOptional(),
              groupName: z
                .string()
                .meta({ description: 'Name of the group associated with the tier.' })
                .exactOptional(),
              loyaltyProgramId: z
                .string()
                .meta({ description: 'Unique identifier of the loyalty program.' })
                .exactOptional(),
              meta: z
                .record(z.string(), z.any())
                .meta({ description: 'Additional metadata related to the tier.' })
                .exactOptional(),
              tierId: z
                .string()
                .meta({ description: 'Unique identifier of the tier.' })
                .exactOptional(),
              tierName: z.string().meta({ description: 'Name of the tier.' }).exactOptional(),
              updatedAt: z
                .string()
                .meta({ description: 'Timestamp when the tier was last updated' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of tier assignments for the subscription.' })
          .exactOptional(),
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
      z.object({
        pid: z.uuid(),
        cid: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .input(z.object({ pid: z.uuid() })),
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
      z.object({
        pid: z.uuid(),
        contactId: z
          .int()
          .meta({
            description:
              'Required if LoyaltySubscriptionId is not provided, must be greater than 0',
          })
          .exactOptional(),
        loyaltySubscriptionId: z
          .string()
          .max(64)
          .meta({ description: 'Required if ContactId is not provided, max length 64' })
          .exactOptional(),
        memberContactIds: z
          .array(z.int())
          .min(1)
          .meta({ description: 'Required, each item must be greater than or equal to 1' }),
      }),
    )
    .output(
      z.object({
        organizationId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unique identifier of the organization.' })
          .exactOptional(),
        ownerContactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unique identifier of the subscription owner.' })
          .exactOptional(),
        memberContactIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({ description: 'List of unique member contact IDs.' })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp when the subscription member was created.' })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp when the subscription member was last updated.' })
          .exactOptional(),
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
    .input(z.object({ pid: z.uuid(), memberContactIds: z.string() })),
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
      z.object({
        pid: z.uuid(),
        contactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: 'Required contact ID; must be greater than 0.' }),
        loyaltySubscriptionId: z
          .string()
          .max(64)
          .meta({ description: 'Optional subscription ID (max length 64).' })
          .exactOptional(),
        creationDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Optional creation date in ISO 8601 format (YYYY-MM-DDThh:mm:ss.ffffff+HH:MM). Must be in the past.',
          })
          .exactOptional(),
        meta: z
          .record(z.string(), z.any())
          .meta({ description: 'Optional metadata associated with the subscription.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        organizationId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unique identifier of the organization.' })
          .exactOptional(),
        loyaltyProgramId: z
          .uuid()
          .meta({ description: 'Unique identifier of the loyalty program.' })
          .exactOptional(),
        versionId: z
          .int()
          .meta({ description: 'Version number of the subscription.' })
          .exactOptional(),
        contactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unique identifier of the contact.' })
          .exactOptional(),
        loyaltySubscriptionId: z
          .string()
          .meta({ description: 'Unique identifier of the subscription.' })
          .exactOptional(),
        meta: z
          .record(z.string(), z.any())
          .meta({ description: 'Metadata associated with the subscription.' })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp when the subscription was created.' })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp when the subscription was last updated.' })
          .exactOptional(),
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
    .input(z.object({ pid: z.uuid(), cpid: z.uuid() }))
    .output(
      z.object({
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of codes' })
          .exactOptional(),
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
      z.object({
        pid: z.uuid(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        state: z.string().default('all').exactOptional(),
        version: z.enum(['active', 'draft']).default('draft').exactOptional(),
      }),
    )
    .output(
      z.object({
        items: z
          .array(
            z.object({
              createdAt: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Timestamp for when this reward was created' })
                .exactOptional(),
              endDate: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Timestamp for when this reward attribution ended' })
                .exactOptional(),
              id: z
                .uuid()
                .meta({ description: 'Unique identifier for the reward' })
                .exactOptional(),
              loyaltyProgramId: z
                .uuid()
                .meta({ description: 'Loyalty Program to which current reward is associated' })
                .exactOptional(),
              name: z.string().meta({ description: 'Name of the reward' }).exactOptional(),
              publicImage: z
                .string()
                .meta({ description: 'Public image of the reward' })
                .exactOptional(),
              startDate: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Timestamp for when this reward attribution started' })
                .exactOptional(),
              state: z.string().meta({ description: 'State of the reward' }).exactOptional(),
              updatedAt: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Timestamp for when this reward attribution was updated' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Items for the current reward' })
          .exactOptional(),
        totalCount: z
          .int()
          .meta({ description: 'Count of the associated parameter in current reward' })
          .exactOptional(),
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
      z.object({
        pid: z.uuid(),
        name: z.string().max(128).meta({ description: 'Internal name of the reward' }),
        publicDescription: z
          .string()
          .max(500)
          .meta({ description: 'Public facing description of the reward' })
          .exactOptional(),
        publicImage: z
          .url()
          .meta({ description: 'URL of the public image for the reward' })
          .exactOptional(),
        publicName: z
          .string()
          .max(128)
          .meta({ description: 'Public facing name of the reward' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the reward' }).exactOptional(),
        loyaltyProgramId: z
          .uuid()
          .meta({ description: 'Loyalty program to which the reward belongs' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the reward' }).exactOptional(),
        publicDescription: z
          .string()
          .meta({ description: 'Public description of the reward' })
          .exactOptional(),
        publicImage: z
          .string()
          .meta({ description: 'Public image URL of the reward' })
          .exactOptional(),
        publicName: z.string().meta({ description: 'Public name of the reward' }).exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp when the reward was created' })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp when the reward was last updated' })
          .exactOptional(),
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
      z.object({
        pid: z.uuid(),
        code: z
          .string()
          .max(128)
          .meta({ description: 'Code generated to attribute reward to a contact' })
          .exactOptional(),
        contactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: 'Contact to attribute the reward' })
          .exactOptional(),
        expirationDate: z.string().meta({ description: 'Reward expiration date' }).exactOptional(),
        loyaltySubscriptionId: z
          .string()
          .meta({ description: 'One of contactId or loyaltySubscriptionId is required' })
          .exactOptional(),
        meta: z
          .record(z.string(), z.any())
          .meta({ description: 'Offer meta information (key/value object)' })
          .exactOptional(),
        rewardId: z.uuid().meta({ description: 'Reward id' }),
        value: z
          .number()
          .min(0.01)
          .max(99999999.99)
          .meta({ description: 'Value of the selected reward config' })
          .exactOptional(),
        validFrom: z
          .string()
          .meta({
            description:
              "Date from which the voucher becomes valid. Accepts RFC 3339 or DD/MM/YYYY HH:MM AM/PM format. Converted to UTC using the organization's timezone.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z.string().meta({ description: 'Generated code' }).exactOptional(),
        consumedAt: z
          .string()
          .meta({ description: 'Timestamp for when this reward was consumed' })
          .exactOptional(),
        contactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the contact that attributed the reward' })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp for when this reward was created' })
          .exactOptional(),
        expirationDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Expiration date of the reward' })
          .exactOptional(),
        id: z.uuid().meta({ description: 'Unique identifier' }).exactOptional(),
        loyaltyProgramId: z
          .string()
          .meta({ description: 'Loyalty Program Id to which attributed reward belongs' })
          .exactOptional(),
        meta: z
          .record(z.string(), z.any())
          .meta({ description: 'Additional data to define the reward' })
          .exactOptional(),
        rewardId: z
          .string()
          .meta({ description: 'Unique identifier for the reward' })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp for when this reward was updated' })
          .exactOptional(),
        value: z
          .number()
          .meta({ description: 'Value of the selected reward config' })
          .exactOptional(),
        validFrom: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Date from which the voucher becomes valid' })
          .exactOptional(),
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
      z.object({
        pid: z.uuid(),
        attributedRewardId: z
          .uuid()
          .meta({ description: 'Unique identifier for the attributed reward' })
          .exactOptional(),
        code: z.string().meta({ description: 'Redemption code for the reward' }).exactOptional(),
        contactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: 'Unique identifier for the contact' })
          .exactOptional(),
        loyaltySubscriptionId: z
          .string()
          .meta({ description: 'Identifier for the loyalty subscription' })
          .exactOptional(),
        meta: z
          .record(z.string(), z.any())
          .meta({ description: 'Additional metadata associated with the redeem request' })
          .exactOptional(),
        order: z
          .object({
            amount: z.float64().meta({ description: 'Total amount of the order' }).exactOptional(),
            billing: z
              .object({
                address: z.string().meta({ description: 'Address of the user' }).exactOptional(),
                city: z.string().meta({ description: 'City of the user' }).exactOptional(),
                countryCode: z
                  .string()
                  .meta({ description: 'Country code of the user' })
                  .exactOptional(),
                paymentMethod: z
                  .string()
                  .meta({ description: 'Payment method opted by the user' })
                  .exactOptional(),
                phone: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Phone number of the user' })
                  .exactOptional(),
                postCode: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: "Postal Code of user's location" })
                  .exactOptional(),
                region: z
                  .string()
                  .meta({ description: 'Region where user resides' })
                  .exactOptional(),
              })
              .meta({ description: 'Billing information for the order' })
              .exactOptional(),
            contact_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Unique identifier for the contact' })
              .exactOptional(),
            coupons: z
              .array(z.string())
              .meta({ description: 'List of coupon codes applied to the order' })
              .exactOptional(),
            createdAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Timestamp when the order was created' })
              .exactOptional(),
            email: z
              .email()
              .meta({ description: 'Email address associated with the order' })
              .exactOptional(),
            id: z.string().meta({ description: 'Unique identifier for the order' }).exactOptional(),
            identifiers: z
              .object({
                ext_id: z
                  .string()
                  .meta({ description: 'External identifier for the order' })
                  .exactOptional(),
                loyalty_subscription_id: z
                  .string()
                  .meta({ description: 'Identifier for the loyalty subscription' })
                  .exactOptional(),
              })
              .meta({ description: 'Additional identifiers for the order' })
              .exactOptional(),
            products: z
              .array(
                z.object({
                  category: z
                    .array(z.string())
                    .meta({ description: 'List of categories the product belongs to' })
                    .exactOptional(),
                  price: z.float64().meta({ description: 'Price of the product' }).exactOptional(),
                  productId: z
                    .string()
                    .meta({ description: 'Unique identifier for the product' })
                    .exactOptional(),
                  quantity: z
                    .float64()
                    .meta({ description: 'Quantity of the product' })
                    .exactOptional(),
                  variantId: z
                    .string()
                    .meta({ description: 'Identifier for the product variant' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'List of products in the order' })
              .exactOptional(),
            status: z.string().meta({ description: 'Current status of the order' }).exactOptional(),
            storeId: z
              .string()
              .meta({ description: 'Identifier for the store where the order was placed' })
              .exactOptional(),
            updatedAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Timestamp when the order was last updated' })
              .exactOptional(),
          })
          .meta({ description: 'Order details for the redemption' })
          .exactOptional(),
        rewardId: z
          .uuid()
          .meta({ description: 'Unique identifier for the reward' })
          .exactOptional(),
        ttl: z
          .int()
          .min(1)
          .meta({ description: 'Time to live in seconds for the redemption request' })
          .exactOptional(),
        autoComplete: z
          .boolean()
          .meta({ description: 'Whether the redemption should be automatically completed' })
          .exactOptional(),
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
    .input(z.object({ pid: z.uuid(), tid: z.string() }))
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
    .input(z.object({ pid: z.uuid(), attributedRewardIds: z.string().exactOptional() })),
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
      z.object({
        pid: z.uuid(),
        attributedRewardId: z
          .uuid()
          .meta({ description: 'Unique identifier for the attributed reward' })
          .exactOptional(),
        code: z.string().meta({ description: 'Validation code for the reward' }).exactOptional(),
        contactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: 'Unique identifier for the contact' })
          .exactOptional(),
        loyaltySubscriptionId: z
          .string()
          .meta({ description: 'Identifier for the loyalty subscription' })
          .exactOptional(),
        pointOfSellId: z
          .string()
          .meta({ description: 'Identifier for the point of sale' })
          .exactOptional(),
        rewardId: z
          .uuid()
          .meta({ description: 'Unique identifier for the reward' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        authorize: z
          .boolean()
          .meta({ description: 'Boolean value to authorize a reward or not' })
          .exactOptional(),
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
      z.object({
        pid: z.uuid(),
        rid: z.uuid(),
        version: z.enum(['active', 'draft']).default('draft').exactOptional(),
      }),
    )
    .output(
      z.object({
        attributionPerConsumer: z
          .int()
          .meta({ description: 'Maximum number of times a consumer can be attributed this reward' })
          .exactOptional(),
        balanceDefinitionId: z
          .uuid()
          .meta({ description: 'Unique identifier for the balance definition' })
          .exactOptional(),
        code: z.string().meta({ description: 'Unique code for the reward' }).exactOptional(),
        codeCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Total number of codes generated' })
          .exactOptional(),
        codeGeneratorId: z
          .uuid()
          .meta({ description: 'Unique identifier for the code generator' })
          .exactOptional(),
        codePoolId: z
          .uuid()
          .meta({ description: 'Unique identifier for the code pool' })
          .exactOptional(),
        config: z
          .string()
          .meta({ description: 'Configuration settings for the reward' })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp when the reward was created' })
          .exactOptional(),
        disabledAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Disabled date of the reward' })
          .exactOptional(),
        endDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'End date of the reward validity' })
          .exactOptional(),
        expirationDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Expiration date of the reward' })
          .exactOptional(),
        expirationModifier: z
          .enum(['startOfPeriod', 'endOfPeriod', 'noModification'])
          .default('noModification')
          .meta({
            description:
              'Select startOfPeriod to configure rewards expiry on start of day/week/month/year. Select endOfPeriod to configure reward expiry on end of day/week/month/year, else select noModification',
          })
          .exactOptional(),
        expirationUnit: z
          .string()
          .meta({
            description: "Unit of time for the rewards's availability (e.g., day/week/month/year).",
          })
          .exactOptional(),
        expirationValue: z
          .int()
          .meta({ description: 'Number of days/weeks/month/year for reward expiry' })
          .exactOptional(),
        generator: z
          .object({
            createdAt: z
              .string()
              .meta({ description: 'Timestamp when the reward was created' })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'Public facing description of the reward' })
              .exactOptional(),
            id: z.uuid().meta({ description: 'Unique identifier for the reward' }).exactOptional(),
            name: z.string().meta({ description: 'Name of the reward' }).exactOptional(),
            pattern: z.string().meta({ description: 'Generated pattern' }).exactOptional(),
            updatedAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Timestamp when the reward was created' })
              .exactOptional(),
          })
          .meta({ description: 'object' })
          .exactOptional(),
        id: z.uuid().meta({ description: 'Unique identifier for the reward' }).exactOptional(),
        limits: z
          .array(
            z.object({
              createdAt: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Timestamp when the reward limit was created' })
                .exactOptional(),
              durationUnit: z
                .string()
                .meta({
                  description:
                    "Unit of time for the reward limit's availability (e.g., day/week/month/year).",
                })
                .exactOptional(),
              durationValue: z
                .int()
                .meta({ description: 'Number of days/weeks/month/year for reward limit' })
                .exactOptional(),
              limitValue: z.int().meta({ description: 'Value of the limit' }).exactOptional(),
              rewardLimitId: z
                .string()
                .meta({ description: 'Unique identifier for the reward limit' })
                .exactOptional(),
              slidingSchedule: z
                .boolean()
                .meta({
                  description:
                    'Select true to calculate all redeems/attributions from the previous value of selected durationUnit to the current time',
                })
                .exactOptional(),
              type: z.string().meta({ description: 'Type of reward' }).exactOptional(),
              updatedAt: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Timestamp when the reward limit was created' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Attribution / Redeem Limits for the reward' })
          .exactOptional(),
        loyaltyProgramId: z
          .uuid()
          .meta({ description: 'Id of the loyalty program to which the current reward belongs to' })
          .exactOptional(),
        meta: z
          .record(z.string(), z.any())
          .meta({ description: 'Additional data for reward definition' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the reward' }).exactOptional(),
        products: z
          .array(
            z.object({
              createdAt: z
                .string()
                .meta({ description: 'Timestamp when the product was created' })
                .exactOptional(),
              imageRef: z
                .string()
                .meta({ description: 'URL of the product image' })
                .exactOptional(),
              productId: z
                .string()
                .meta({ description: 'Unique identifier for the product' })
                .exactOptional(),
              value: z.string().meta({ description: 'string' }).exactOptional(),
            }),
          )
          .meta({ description: 'Selected products for reward definition' })
          .exactOptional(),
        publicDescription: z
          .string()
          .meta({ description: 'Public description for the reward' })
          .exactOptional(),
        publicImage: z
          .string()
          .meta({ description: 'Public Image for the reward' })
          .exactOptional(),
        publicName: z.string().meta({ description: 'Public name for the reward' }).exactOptional(),
        redeemPerConsumer: z
          .int()
          .meta({ description: 'Defines the redeem limit for the consumer' })
          .exactOptional(),
        redeemRules: z
          .array(z.string())
          .meta({ description: 'Rules defined to redeem a reward' })
          .exactOptional(),
        rewardConfigs: z
          .object({
            attribution: z
              .string()
              .meta({ description: 'Attribution config of the reward' })
              .exactOptional(),
            code: z.string().meta({ description: 'Code config of the reward' }).exactOptional(),
            value: z.string().meta({ description: 'Value config of the reward' }).exactOptional(),
          })
          .meta({ description: 'object' })
          .exactOptional(),
        rule: z
          .object({
            condition: RuleConditionResponseSchema.meta({
              description: 'Selected rule condition',
            }).exactOptional(),
            createdAt: z
              .string()
              .meta({ description: 'Timestamp when the rule was created' })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'Description of the rule' })
              .exactOptional(),
            event: z
              .object({
                name: z.string().meta({ description: 'Name of the event' }).exactOptional(),
                source: z.string().meta({ description: 'Source of the event' }).exactOptional(),
              })
              .meta({ description: 'Selected event in the rule' })
              .exactOptional(),
            isInternal: z
              .boolean()
              .meta({ description: "Metric to identify if it's an internal rule or not" })
              .exactOptional(),
            loyaltyProgramId: z
              .string()
              .meta({ description: 'Loyalty Program id to which current rule is associated' })
              .exactOptional(),
            loyaltyVersionId: z
              .int()
              .meta({ description: 'Loyalty Version id to which current rule is associated' })
              .exactOptional(),
            meta: z
              .any()
              .meta({ description: 'Additional data to define the rule' })
              .exactOptional(),
            name: z.string().meta({ description: 'Rule name' }).exactOptional(),
            results: z
              .array(
                z.object({
                  action: z
                    .string()
                    .meta({ description: 'Action for the defined rule' })
                    .exactOptional(),
                  parameters: z
                    .array(
                      z.object({
                        name: z.string().meta({ description: 'Name of the rule' }).exactOptional(),
                        value: ValueResponseSchema.meta({
                          description: 'Selected value of the parameter to define the rule',
                        }).exactOptional(),
                      }),
                    )
                    .meta({ description: 'Parameters to define the reward' })
                    .exactOptional(),
                  service: z
                    .string()
                    .meta({ description: 'Selected service to define the reward' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Results of the rule definition' })
              .exactOptional(),
            ruleId: z
              .string()
              .meta({ description: 'Unique identifier for the rule' })
              .exactOptional(),
            ruleType: z.string().meta({ description: 'Type of the rule' }).exactOptional(),
            updatedAt: z
              .string()
              .meta({ description: 'Timestamp when the rule was updated' })
              .exactOptional(),
          })
          .meta({ description: 'Rule to define the reward' })
          .exactOptional(),
        startDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Start date of attribution of the reward' })
          .exactOptional(),
        subtractBalanceDefinitionId: z
          .string()
          .meta({
            description: 'Id of the selected balance while redeeming / attributing a reward',
          })
          .exactOptional(),
        subtractBalanceStrategy: z
          .string()
          .meta({ description: 'Strategy of the Balance while redeeming / attributing a reward' })
          .exactOptional(),
        subtractBalanceValue: z
          .int()
          .meta({
            description: 'Amount of balance to be selected while redeeming / attributing a reward',
          })
          .exactOptional(),
        subtractTotalBalance: z
          .boolean()
          .meta({ description: 'Value to indicate to subtract full balance or not' })
          .exactOptional(),
        totalAttribution: z
          .int()
          .meta({ description: 'Defines the limit to which a consumer can attribute a reward' })
          .exactOptional(),
        totalRedeem: z
          .int()
          .meta({ description: 'Defines the limit to which a consumer can redeem a reward' })
          .exactOptional(),
        triggerId: z
          .string()
          .meta({ description: 'Id of the Rule to be updated for that reward' })
          .exactOptional(),
        unit: z.string().meta({ description: 'Selected unit of the balance' }).exactOptional(),
        updatedAt: z
          .string()
          .meta({ description: 'Timestamp for when this reward was last updated.' })
          .exactOptional(),
        value: z
          .float64()
          .meta({ description: 'Value of metric in selected config for reward definition' })
          .exactOptional(),
        valueType: z
          .string()
          .meta({ description: 'Type of config selected for reward definition' })
          .exactOptional(),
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
      z.object({
        pid: z.uuid(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        sortField: z.enum(['updatedAt', 'createdAt']).default('updatedAt').exactOptional(),
        contactId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
        metadata_key_value: z.string().exactOptional(),
        rewardId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        contactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Contact id associated with the current reward' })
          .exactOptional(),
        contactRewards: z
          .array(
            z.object({
              code: z.string().meta({ description: 'Generated code' }).exactOptional(),
              consumedAt: z
                .string()
                .meta({ description: 'Timestamp when the reward limit was consumed' })
                .exactOptional(),
              createdAt: z
                .string()
                .meta({ description: 'Timestamp when the reward limit was created' })
                .exactOptional(),
              expirationDate: z
                .string()
                .meta({ description: 'Reward expiration date' })
                .exactOptional(),
              id: z
                .string()
                .meta({ description: 'Unique identifier for the contact' })
                .exactOptional(),
              meta: z
                .record(z.string(), z.any())
                .meta({ description: 'Additional data for the reward' })
                .exactOptional(),
              rewardId: z
                .string()
                .meta({ description: 'Unique identifier for the reward' })
                .exactOptional(),
              unit: z
                .string()
                .meta({ description: 'Unit of the balance selected in the reward definition' })
                .exactOptional(),
              updatedAt: z
                .string()
                .meta({ description: 'Timestamp when the reward limit was updated' })
                .exactOptional(),
              value: z
                .number()
                .meta({ description: 'Value of the selected reward config' })
                .exactOptional(),
              validFrom: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date from which the voucher becomes valid' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of all the rewards for current contact' })
          .exactOptional(),
        count: z
          .int()
          .meta({ description: 'Count of the rewards associated with the current contact' })
          .exactOptional(),
        loyaltyProgramId: z
          .string()
          .meta({ description: 'Loyalty Program Id for the contact' })
          .exactOptional(),
        loyaltySubscriptionId: z
          .string()
          .meta({ description: 'Loyalty Subscription Id for the contact' })
          .exactOptional(),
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
    .input(z.object({ pid: z.uuid(), cid: z.uuid(), tid: z.uuid() }))
    .output(
      z.object({
        contactId: z
          .int()
          .meta({ description: 'Contact to which the tier is assigned' })
          .exactOptional(),
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        groupId: z
          .uuid()
          .meta({ description: 'Group Id to which the tier is associated' })
          .exactOptional(),
        id: z
          .uuid()
          .meta({ description: 'Unique identifier for the assigned tier' })
          .exactOptional(),
        loyaltyProgramId: z
          .uuid()
          .meta({ description: 'Associated loyalty program Id' })
          .exactOptional(),
        meta: z.record(z.string(), z.any()).meta({ description: 'object' }).exactOptional(),
        updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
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
    .input(
      z.object({
        pid: z.uuid(),
        version: z.enum(['active', 'draft']).default('draft').exactOptional(),
      }),
    )
    .output(z.object({ items: z.array(TierGroupSchema).exactOptional() })),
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
      z.object({
        pid: z.uuid(),
        downgradeStrategy: z
          .enum(['real_time', 'membership_anniversary', 'tier_anniversary'])
          .default('real_time')
          .meta({
            description:
              'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the tier group' }),
        meta: z
          .looseObject({
            isInternal: z
              .boolean()
              .meta({ description: 'Indicates whether the tier group is internal.' })
              .exactOptional(),
          })
          .meta({
            description: 'Additional metadata for the tier group.',
            examples: [{ isInternal: true }],
          })
          .exactOptional(),
        tierOrder: z
          .array(z.string())
          .meta({ description: 'Order of the tiers in the group in ascending order' })
          .exactOptional(),
        upgradeStrategy: z
          .enum(['real_time', 'membership_anniversary', 'tier_anniversary'])
          .default('real_time')
          .meta({
            description:
              'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
          })
          .exactOptional(),
        upgradeSchedule: z
          .object({
            durationValue: z
              .int()
              .meta({ description: 'Duration value for the schedule.' })
              .exactOptional(),
            durationUnit: z
              .enum(['day', 'week', 'month', 'year'])
              .meta({ description: 'Duration unit for the schedule.' })
              .exactOptional(),
            durationModifier: z
              .enum(['start_of_period', 'end_of_period'])
              .meta({ description: 'Modifier for the duration.' })
              .exactOptional(),
            scheduledDate: z
              .string()
              .meta({ description: 'Scheduled date in DD/MM format.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Schedule configuration for tier upgrades. Required when upgradeStrategy is set to a schedule-based strategy.',
          })
          .exactOptional(),
        downgradeSchedule: z
          .object({
            durationValue: z
              .int()
              .meta({ description: 'Duration value for the schedule.' })
              .exactOptional(),
            durationUnit: z
              .enum(['day', 'week', 'month', 'year'])
              .meta({ description: 'Duration unit for the schedule.' })
              .exactOptional(),
            durationModifier: z
              .enum(['start_of_period', 'end_of_period'])
              .meta({ description: 'Modifier for the duration.' })
              .exactOptional(),
            scheduledDate: z
              .string()
              .meta({ description: 'Scheduled date in DD/MM format.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Schedule configuration for tier downgrades. Required when downgradeStrategy is set to a schedule-based strategy.',
          })
          .exactOptional(),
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
      z.object({
        pid: z.uuid(),
        gid: z.uuid(),
        version: z.enum(['active', 'draft']).default('draft').exactOptional(),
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
      z.object({
        pid: z.uuid(),
        gid: z.uuid(),
        downgradeStrategy: z
          .enum(['real_time', 'membership_anniversary', 'tier_anniversary'])
          .default('real_time')
          .meta({
            description:
              'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
          }),
        name: z.string().meta({ description: 'Name of the tier group' }),
        meta: z
          .looseObject({
            isInternal: z
              .boolean()
              .meta({ description: 'Indicates whether the tier group is internal.' })
              .exactOptional(),
          })
          .meta({
            description: 'Additional metadata for the tier group.',
            examples: [{ isInternal: true }],
          })
          .exactOptional(),
        tierOrder: z
          .array(z.uuid())
          .meta({
            description: 'Order of the tiers in the group in ascending order',
            examples: [[]],
          }),
        upgradeStrategy: z
          .enum(['real_time', 'membership_anniversary', 'tier_anniversary'])
          .default('real_time')
          .meta({
            description:
              'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
          }),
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
    .input(z.object({ pid: z.uuid(), gid: z.uuid() }))
    .output(z.string()),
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
      z.object({
        pid: z.uuid(),
        gid: z.uuid(),
        accessConditions: z.array(
          z.object({
            balanceDefinitionId: z
              .uuid()
              .meta({ description: 'Balance definition identifier for accessing the tier' })
              .exactOptional(),
            minimumValue: z
              .int()
              .meta({ description: 'Minimum value required to access the tier' })
              .exactOptional(),
          }),
        ),
        imageRef: z.string().meta({ description: 'Image of the tier' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the tier to be created' }),
        tierRewards: z
          .array(
            z.object({
              rewardId: z.uuid().meta({ description: 'Reward unique identifier' }).exactOptional(),
            }),
          )
          .exactOptional(),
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
    .input(
      z.object({
        pid: z.uuid(),
        version: z.enum(['active', 'draft']).default('draft').exactOptional(),
      }),
    )
    .output(z.object({ items: z.array(TierSchema).exactOptional() })),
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
      z.object({
        pid: z.uuid(),
        tid: z.uuid(),
        accessConditions: z.array(
          z.object({
            balanceDefinitionId: z
              .uuid()
              .meta({ description: 'Balance definition identifier for accessing the tier' })
              .exactOptional(),
            minimumValue: z
              .int()
              .meta({ description: 'Minimum value required to access the tier' })
              .exactOptional(),
          }),
        ),
        imageRef: z.string().meta({ description: 'Image of the tier' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the tier to be created' }),
        tierRewards: z.array(
          z.object({
            rewardId: z.uuid().meta({ description: 'Reward unique identifier' }).exactOptional(),
          }),
        ),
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
    .input(z.object({ pid: z.uuid(), tid: z.uuid() }))
    .output(z.string()),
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
      z.object({
        passId: z.uuid(),
        contactId: z.string(),
        byExtId: z.stringbool().default(false).exactOptional(),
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
      z.object({
        installationId: z.uuid(),
        amountSpent: z
          .float32()
          .meta({
            description:
              'Amount spent during the visit or transaction. Useful for point-of-sale integrations and purchase tracking.',
            examples: [45.99],
          })
          .exactOptional(),
        customData: z
          .record(z.string(), z.any())
          .meta({
            description:
              "Arbitrary key/value pairs merged into the scan event's properties, for use in automations and segmentation (e.g. register id, cashier, department). Reserved keys take precedence over the same keys supplied here: `passId` is always set by the endpoint, and `location`, `amountSpent` and `eventTag` are replaced by the matching top-level fields when those are sent.",
            examples: [{ register_id: 'POS-12', cashier: 'Alice' }],
          })
          .exactOptional(),
        eventTag: z
          .string()
          .meta({
            description:
              'Free-form tag identifying the event or context of the scan (e.g. an event name a contact attended). Useful to segment or route automations.',
            examples: ['Summer2026'],
          })
          .exactOptional(),
        location: z
          .string()
          .meta({
            description:
              'Location where the scan occurred. Can be a store name, address, or any identifier relevant to your use case.',
            examples: ['Mall of America, Minneapolis'],
          })
          .exactOptional(),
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
      z.object({
        category: z
          .enum([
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
          ])
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          triggers: z
            .array(
              z.object({
                type: z
                  .string()
                  .meta({ description: 'The trigger type, as used in `triggers[].type`' })
                  .exactOptional(),
                category: z
                  .string()
                  .meta({
                    description: 'Category of the type, as accepted by the `category` parameter',
                    examples: ['contacts'],
                  })
                  .exactOptional(),
                description: z.string().exactOptional(),
                event_names: z
                  .array(z.string())
                  .meta({
                    description:
                      'custom_event only. The custom events the account already receives; `event_name` must be one of them.',
                  })
                  .exactOptional(),
                readiness: z
                  .string()
                  .meta({
                    description:
                      'no_event_yet for order_created or cart_updated when eCommerce is active but the account has not received such an event yet; the automation starts with the first one. Absent otherwise.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Trigger types this account can use' })
            .exactOptional(),
          unavailable_triggers: z
            .array(
              z.object({
                type: z.string().meta({ description: 'The trigger type' }).exactOptional(),
                category: z
                  .string()
                  .meta({
                    description: 'Category of the type, as accepted by the `category` parameter',
                    examples: ['contacts'],
                  })
                  .exactOptional(),
                requires: z
                  .string()
                  .meta({ description: 'What is missing, for example ecommerce_activation' })
                  .exactOptional(),
                message: z
                  .string()
                  .meta({
                    description: 'What must be set up in Brevo before the trigger can be used.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Triggers this account cannot use yet, with what they need. Always present (empty when none).',
            })
            .exactOptional(),
          steps: z
            .array(
              z.object({
                type: z
                  .string()
                  .meta({ description: 'The step type, as used in `steps[].type`' })
                  .exactOptional(),
                category: z
                  .string()
                  .meta({
                    description: 'Category of the type, as accepted by the `category` parameter',
                    examples: ['contacts'],
                  })
                  .exactOptional(),
                description: z.string().exactOptional(),
                unavailable_fields: z
                  .array(z.string())
                  .meta({
                    description:
                      'Fields of this step that are not enabled for this account and are refused with `not_available`, for example ["auth", "headers"] on call_webhook when webhook authentication is not enabled. Absent when every field is available.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Step types this account can use' })
            .exactOptional(),
        })
        .meta({
          description:
            'The trigger types and step types this account can use, each with its name and a short description.',
        }),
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
    .input(z.object({ type: z.string().regex(/^[a-z][a-z0-9_]{0,63}$/) }))
    .output(
      z
        .object({
          title: z.string().meta({ description: 'The type name' }).exactOptional(),
          description: z
            .string()
            .meta({ description: 'What the trigger or step does' })
            .exactOptional(),
          'x-kind': z
            .enum(['trigger', 'step'])
            .meta({ description: 'trigger or step' })
            .exactOptional(),
          type: z.string().meta({ description: 'Always object' }).exactOptional(),
          properties: z
            .any()
            .meta({ description: 'The fields of the trigger or step object, as JSON Schema' })
            .exactOptional(),
          required: z
            .array(z.string())
            .meta({ description: 'Fields that must be sent' })
            .exactOptional(),
          additionalProperties: z
            .boolean()
            .meta({ description: 'Always false. Unknown fields are refused.' })
            .exactOptional(),
        })
        .meta({
          description:
            'JSON Schema of one trigger object (for `triggers[]`) or one step object (for `steps[]`), with `title` (the type), `description`, `x-kind` (`trigger` or `step`), `properties`, `required` and `additionalProperties: false`. A field with `x-lookup` takes an ID from another resource; the value names that lookup (see the operation description).\n',
        }),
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
      z.object({
        name: z.string().min(1).max(255).exactOptional(),
        status: z.enum(['active', 'pause', 'inactive']).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        triggerTypes: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total_workflows_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Number of automations that match the filters, whatever `limit` and `offset`',
          })
          .exactOptional(),
        workflows: z
          .array(
            z.object({
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'ID of the automation, for `GET /automation/workflows/{workflowId}` and `PUT /automation/workflows/{workflowId}`',
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'Name of the automation, as shown in Brevo' })
                .exactOptional(),
              status: z
                .string()
                .meta({
                  description: 'active, pause, or inactive (a draft or a stopped automation)',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The matching automations, newest first' })
          .exactOptional(),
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
      z.object({
        name: z
          .string()
          .max(255)
          .meta({
            description: 'Name of the automation, as shown in Brevo. 1 to 255 characters.',
            examples: ['Welcome series'],
          }),
        description: z
          .string()
          .meta({
            description: 'Optional internal description of the automation',
            examples: ['Welcomes new newsletter subscribers'],
          })
          .exactOptional(),
        reentry: z
          .object({
            allowed: z
              .boolean()
              .meta({
                description:
                  'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
              })
              .exactOptional(),
            delay: z
              .string()
              .meta({
                description:
                  'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
          })
          .exactOptional(),
        triggers: z
          .array(
            z.strictObject({
              type: z
                .enum([
                  'added_to_lists',
                  'order_created',
                  'cart_updated',
                  'custom_event',
                  'contact_match_one_segment',
                  'anniversary',
                  'page_visited',
                  'removed_from_lists',
                  'manual_trigger',
                ])
                .meta({ description: 'Trigger type, as listed by `GET /automation/catalog`' }),
              lists: z
                .array(
                  z.object({
                    id: z.int().min(1).meta({ description: 'List ID' }),
                    name: z
                      .string()
                      .meta({
                        description:
                          "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                      }),
                  }),
                )
                .meta({
                  description:
                    'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
                })
                .exactOptional(),
              event_name: z
                .string()
                .max(100)
                .meta({
                  description:
                    'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
                })
                .exactOptional(),
              segment: z
                .object({
                  id: z.int().min(1).meta({ description: 'Segment ID' }),
                  name: z.string().meta({ description: 'Segment name' }),
                })
                .meta({
                  description:
                    'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
                })
                .exactOptional(),
              schedule: z
                .any()
                .meta({
                  description:
                    'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
                })
                .exactOptional(),
              attribute: z
                .string()
                .meta({
                  description:
                    "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
                })
                .exactOptional(),
              when: z
                .enum(['same_day', 'before_the_date', 'after_the_date'])
                .meta({
                  description:
                    'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
                })
                .exactOptional(),
              offset: z
                .object({
                  duration: z
                    .int()
                    .min(1)
                    .meta({ description: 'How many units before or after the date' }),
                  unit: z.enum(['day', 'week', 'month']).meta({ description: 'Unit of duration' }),
                })
                .meta({
                  description:
                    'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .max(3)
          .meta({
            description:
              'What starts the automation: 1 to 3 trigger objects, each type at most once. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
          }),
        steps: z
          .array(
            z.strictObject({
              id: z
                .string()
                .regex(/^[A-Za-z0-9_-]{1,32}$/)
                .meta({
                  description:
                    'Your label for this step, unique in the request. 1 to 32 letters, digits, _ or -. Not stored; Brevo assigns the real step IDs.',
                  examples: ['mail'],
                }),
              type: z
                .enum([
                  'send_email',
                  'time_delay',
                  'add_to_list',
                  'remove_from_list',
                  'update_contact_attribute',
                  'call_webhook',
                  'send_sms',
                  'delete_contact',
                  'blocklist_contact',
                  'start_another_workflow',
                  'go_to_step',
                  'percentage_split',
                ])
                .meta({ description: 'Step type, as listed by `GET /automation/catalog`' }),
              next: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The id of the step that runs after this one, or null for the last step. Always send it.',
                }),
              send_email: z
                .any()
                .meta({
                  description:
                    'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
                })
                .exactOptional(),
              time_delay: z
                .any()
                .meta({
                  description:
                    'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
                })
                .exactOptional(),
              add_to_list: z
                .any()
                .meta({
                  description:
                    'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                })
                .exactOptional(),
              remove_from_list: z
                .any()
                .meta({
                  description:
                    'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                })
                .exactOptional(),
              update_contact_attribute: z
                .any()
                .meta({
                  description:
                    'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
                })
                .exactOptional(),
              call_webhook: z
                .any()
                .meta({
                  description:
                    'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
                })
                .exactOptional(),
              send_sms: z
                .any()
                .meta({
                  description:
                    'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
                })
                .exactOptional(),
              delete_contact: z
                .any()
                .meta({
                  description:
                    'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
                })
                .exactOptional(),
              blocklist_contact: z
                .any()
                .meta({
                  description:
                    'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
                })
                .exactOptional(),
              start_another_workflow: z
                .any()
                .meta({
                  description:
                    'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
                })
                .exactOptional(),
              go_to_step: z
                .any()
                .meta({
                  description:
                    'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
                })
                .exactOptional(),
              percentage_split: z
                .any()
                .meta({
                  description:
                    'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .max(50)
          .meta({
            description:
              'What the automation does, 1 to 50 step objects, one after the other, divided into paths by a percentage_split: `{"id": "<your label>", "type": "<step type>", "<step type>": {<fields>}, "next": "<label of the next step>" or null}`. `id` is your own label (letters, digits, _ or -, unique), `next` is required: another step\'s id, or null for the last step of a path. A step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
          }),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'ID of the new automation. The draft is listed in Brevo under Automations.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Status of the new automation. Always a draft (inactive) until it is activated.',
          })
          .exactOptional(),
        warnings: z
          .array(
            z.object({
              path: z
                .string()
                .meta({
                  description:
                    'Where the problem is, for example steps[1].send_email.template_id or triggers[0]',
                })
                .exactOptional(),
              code: z
                .string()
                .meta({
                  description:
                    'template_inactive, template_no_sender, reentry_recommended, event_data_unavailable, list_name_replaced, segment_name_replaced, unicode_needed or us_compliance_off',
                })
                .exactOptional(),
              message: z
                .string()
                .meta({ description: 'What the warning means and how to resolve it' })
                .exactOptional(),
              template_id: z
                .int()
                .meta({ description: 'The template concerned (template warnings only)' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              "Problems that do not block the draft but should be resolved before activating it, the same as validate returns, for example an email template that is inactive or has no sender, a recurring trigger without re-entry, or a list name replaced by the account's.",
          })
          .exactOptional(),
        definition: AutomationWorkflowDefinitionSchema.meta({
          description:
            'The new workflow, as `GET /automation/workflows/{workflowId}` returns it, with `editor_url`',
        }).exactOptional(),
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
      z.object({
        workflow_id: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        name: z
          .string()
          .max(255)
          .meta({
            description: 'Name of the automation, as shown in Brevo. 1 to 255 characters.',
            examples: ['Welcome series'],
          }),
        description: z
          .string()
          .meta({
            description: 'Optional internal description of the automation',
            examples: ['Welcomes new newsletter subscribers'],
          })
          .exactOptional(),
        reentry: z
          .object({
            allowed: z
              .boolean()
              .meta({
                description:
                  'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
              })
              .exactOptional(),
            delay: z
              .string()
              .meta({
                description:
                  'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
          })
          .exactOptional(),
        triggers: z
          .array(
            z.strictObject({
              id: z
                .union([z.int(), z.string()])
                .meta({
                  description:
                    'Only with `workflow_id` (a dry run of an edit). The integer id of an existing trigger, as `GET /automation/workflows/{workflowId}` returns it, keeps that trigger. Without an id, or with a text label, the trigger is new. With `workflow_id`, a label written as a whole number, such as "3", is the id 3: it names the existing trigger 3, or is refused with `unknown_trigger_id`.',
                  examples: [1],
                })
                .exactOptional(),
              type: z
                .enum([
                  'added_to_lists',
                  'order_created',
                  'cart_updated',
                  'custom_event',
                  'contact_match_one_segment',
                  'anniversary',
                  'page_visited',
                  'removed_from_lists',
                  'manual_trigger',
                ])
                .meta({ description: 'Trigger type, as listed by `GET /automation/catalog`' }),
              lists: z
                .array(
                  z.object({
                    id: z.int().min(1).meta({ description: 'List ID' }),
                    name: z
                      .string()
                      .meta({
                        description:
                          "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                      }),
                  }),
                )
                .meta({
                  description:
                    'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
                })
                .exactOptional(),
              event_name: z
                .string()
                .max(100)
                .meta({
                  description:
                    'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
                })
                .exactOptional(),
              segment: z
                .object({
                  id: z.int().min(1).meta({ description: 'Segment ID' }),
                  name: z.string().meta({ description: 'Segment name' }),
                })
                .meta({
                  description:
                    'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
                })
                .exactOptional(),
              schedule: z
                .any()
                .meta({
                  description:
                    'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
                })
                .exactOptional(),
              attribute: z
                .string()
                .meta({
                  description:
                    "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
                })
                .exactOptional(),
              when: z
                .enum(['same_day', 'before_the_date', 'after_the_date'])
                .meta({
                  description:
                    'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
                })
                .exactOptional(),
              offset: z
                .object({
                  duration: z
                    .int()
                    .min(1)
                    .meta({ description: 'How many units before or after the date' }),
                  unit: z.enum(['day', 'week', 'month']).meta({ description: 'Unit of duration' }),
                })
                .meta({
                  description:
                    'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .max(3)
          .meta({
            description:
              'What starts the automation: 1 to 3 trigger objects, each type at most once. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
          }),
        steps: z
          .array(
            z.strictObject({
              id: z
                .union([z.int(), z.string()])
                .meta({
                  description:
                    'Your label for this step, unique in the request. 1 to 32 letters, digits, _ or -. Not stored; Brevo assigns the real step IDs. With `workflow_id` (a dry run of an edit), the integer id of an existing step, as `GET /automation/workflows/{workflowId}` returns it, keeps that step; a text label adds a new step. With `workflow_id`, a label written as a whole number, such as "3", is not a label: it is the id 3, which names the existing step 3 of `workflow_id`, or is refused with `unknown_step_id` when the workflow has no step 3.',
                  examples: ['mail'],
                }),
              type: z
                .enum([
                  'send_email',
                  'time_delay',
                  'add_to_list',
                  'remove_from_list',
                  'update_contact_attribute',
                  'call_webhook',
                  'send_sms',
                  'delete_contact',
                  'blocklist_contact',
                  'start_another_workflow',
                  'go_to_step',
                  'percentage_split',
                ])
                .meta({ description: 'Step type, as listed by `GET /automation/catalog`' }),
              next: z
                .union([z.int().nullable(), z.string().nullable()])
                .meta({
                  description:
                    'The id or label of the step that runs after this one, or null for the last step. Always send it. With `workflow_id`, an integer refers to an existing step.',
                }),
              send_email: z
                .any()
                .meta({
                  description:
                    'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
                })
                .exactOptional(),
              time_delay: z
                .any()
                .meta({
                  description:
                    'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
                })
                .exactOptional(),
              add_to_list: z
                .any()
                .meta({
                  description:
                    'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                })
                .exactOptional(),
              remove_from_list: z
                .any()
                .meta({
                  description:
                    'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                })
                .exactOptional(),
              update_contact_attribute: z
                .any()
                .meta({
                  description:
                    'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
                })
                .exactOptional(),
              call_webhook: z
                .any()
                .meta({
                  description:
                    'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
                })
                .exactOptional(),
              send_sms: z
                .any()
                .meta({
                  description:
                    'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
                })
                .exactOptional(),
              delete_contact: z
                .any()
                .meta({
                  description:
                    'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
                })
                .exactOptional(),
              blocklist_contact: z
                .any()
                .meta({
                  description:
                    'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
                })
                .exactOptional(),
              start_another_workflow: z
                .any()
                .meta({
                  description:
                    'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
                })
                .exactOptional(),
              go_to_step: z
                .any()
                .meta({
                  description:
                    'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
                })
                .exactOptional(),
              percentage_split: z
                .any()
                .meta({
                  description:
                    'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .max(50)
          .meta({
            description:
              'What the automation does, 1 to 50 step objects, one after the other, divided into paths by a percentage_split: `{"id": "<your label>", "type": "<step type>", "<step type>": {<fields>}, "next": "<label of the next step>" or null}`. `id` is your own label (letters, digits, _ or -, unique), `next` is required: another step\'s id, or null for the last step of a path. A step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
          }),
        version: z
          .string()
          .meta({
            description:
              'Only with `workflow_id`, and then required. The `version` that `GET /automation/workflows/{workflowId}` returned. Refused without `workflow_id`.',
          })
          .exactOptional(),
        confirm_contact_exit: z
          .boolean()
          .meta({
            description:
              'Only with `workflow_id`. True to accept that the contacts waiting on the removed steps leave the automation. Refused without `workflow_id`.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        valid: z
          .boolean()
          .meta({ description: 'True when `POST /automation/workflows` would accept this body' })
          .exactOptional(),
        errors: z
          .array(
            z.object({
              path: z.string().exactOptional(),
              code: z.string().exactOptional(),
              message: z.string().exactOptional(),
            }),
          )
          .meta({
            description:
              'Every problem found, each with the JSON `path` in the request (for example steps[2].time_delay.duration), a `code` (required, invalid_value, invalid_graph, unknown_field (a key the request does not have; `version` or `confirm_contact_exit` without `workflow_id` means an update body: validate it with `workflow_id`), unknown_step, unsupported_type, restricted_by_plan, not_available, event_not_found, template_not_found; with `workflow_id` also version_required, version_conflict, unsupported_workflow, unknown_step_id, unknown_trigger_id, unsupported_setting and contacts_would_exit) and a `message`. Empty when valid.\n',
          })
          .exactOptional(),
        warnings: z
          .array(
            z.object({
              path: z.string().exactOptional(),
              code: z.string().exactOptional(),
              message: z.string().exactOptional(),
              template_id: z.int().exactOptional(),
            }),
          )
          .meta({
            description:
              "Problems that do not block the draft but should be resolved before activating it, each with `path`, `code` and `message`: template_inactive and template_no_sender (with `template_id`; a template made with `POST /smtp/templates` sends from the sender of its `senderId`, so pass an active sender from `GET /senders` when you make one), reentry_recommended (path triggers[i]) for an order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger when `reentry` is not allowed, because each contact will then run the workflow at most once, ever; list_name_replaced and segment_name_replaced (a list or segment name differs from the account's; the account's name is stored); unicode_needed (SMS content with characters outside the GSM 7-bit alphabet and unicode false); us_compliance_off (organisation_prefix or unsubscribe_instructions sent with manage_us_compliance false; they are not stored); event_data_unavailable (a call_webhook include_event_data, or SMS content with `{{ params.* }}` and no event_data, when not every trigger is an event: the event variables stay empty).\n",
          })
          .exactOptional(),
        definition: AutomationWorkflowDefinitionSchema.meta({
          description:
            'When valid, the automation as it would be created or, with `workflow_id`, as it would be after the edit. Its `version` is only a preview of the version after the edit; never send it as `version` (send `current_version`).',
        }).exactOptional(),
        changes: z
          .any()
          .meta({
            description:
              'With `workflow_id` only. What the edit would do, as `PUT /automation/workflows/{workflowId}` returns it (workflow name_changed, description_changed and reentry_changed; triggers and steps kept, changed, added, replaced, removed, moved, where moved is a subset of kept; templates copied and kept)',
          })
          .exactOptional(),
        impact: z
          .any()
          .meta({
            description:
              'With `workflow_id` only. `{"waiting_contacts", "steps": [{id, type, waiting_contacts}]}`: the contacts waiting on steps the edit removes from an active or paused automation; they would leave it',
          })
          .exactOptional(),
        current_version: z
          .string()
          .meta({
            description:
              "With `workflow_id`, always (valid or not). The automation's stored version, the one to send as `version` to `PUT /automation/workflows/{workflowId}`; when it differs from the `version` you sent, the answer has a version_conflict error.",
          })
          .exactOptional(),
        unsupported: z
          .array(z.any())
          .meta({
            description:
              'With `workflow_id`, on an unsupported_workflow error only. The parts the public API cannot express, each `{kind (trigger, step, condition or workflow, as for more than 3 entry triggers), id, type, reason}`; the automation can only be edited in the Brevo editor.',
          })
          .exactOptional(),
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
      z.object({
        workflowId: z.coerce.bigint().pipe(z.int64().min(1n)),
        format: z.literal('request').exactOptional(),
      }),
    )
    .output(z.xor([AutomationWorkflowDefinitionSchema, AutomationWorkflowEditableSchema])),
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
      z.object({
        workflowId: z.coerce.bigint().pipe(z.int64().min(1n)),
        name: z
          .string()
          .max(255)
          .meta({
            description: 'Name of the automation, as shown in Brevo. 1 to 255 characters.',
            examples: ['Welcome series'],
          }),
        description: z
          .string()
          .meta({
            description:
              'Optional internal description of the automation. The edit is a full replace, so leaving it out removes the stored description; `GET /automation/workflows/{workflowId}` with `format` request includes it in `request` when the automation has one, so keep it to keep it.',
            examples: ['Welcomes new newsletter subscribers'],
          })
          .exactOptional(),
        reentry: z
          .object({
            allowed: z
              .boolean()
              .meta({
                description:
                  'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
              })
              .exactOptional(),
            delay: z
              .string()
              .meta({
                description:
                  'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
          })
          .exactOptional(),
        triggers: z
          .array(
            z.strictObject({
              id: z
                .union([z.int(), z.string()])
                .meta({
                  description:
                    'Optional. The integer id of an existing trigger, as `GET /automation/workflows/{workflowId}` returns it, keeps that trigger. Without an id, or with a text label, the trigger is new. A label written as a whole number, such as "3", is the id 3: it names the existing trigger 3, or is refused with `unknown_trigger_id`.',
                  examples: [1],
                })
                .exactOptional(),
              type: z
                .enum([
                  'added_to_lists',
                  'order_created',
                  'cart_updated',
                  'custom_event',
                  'contact_match_one_segment',
                  'anniversary',
                  'page_visited',
                  'removed_from_lists',
                  'manual_trigger',
                ])
                .meta({ description: 'Trigger type, as listed by `GET /automation/catalog`' }),
              lists: z
                .array(
                  z.object({
                    id: z.int().min(1).meta({ description: 'List ID' }),
                    name: z
                      .string()
                      .meta({
                        description:
                          "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                      }),
                  }),
                )
                .meta({
                  description:
                    'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
                })
                .exactOptional(),
              event_name: z
                .string()
                .max(100)
                .meta({
                  description:
                    'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
                })
                .exactOptional(),
              segment: z
                .object({
                  id: z.int().min(1).meta({ description: 'Segment ID' }),
                  name: z.string().meta({ description: 'Segment name' }),
                })
                .meta({
                  description:
                    'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
                })
                .exactOptional(),
              schedule: z
                .any()
                .meta({
                  description:
                    'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
                })
                .exactOptional(),
              attribute: z
                .string()
                .meta({
                  description:
                    "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
                })
                .exactOptional(),
              when: z
                .enum(['same_day', 'before_the_date', 'after_the_date'])
                .meta({
                  description:
                    'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
                })
                .exactOptional(),
              offset: z
                .object({
                  duration: z
                    .int()
                    .min(1)
                    .meta({ description: 'How many units before or after the date' }),
                  unit: z.enum(['day', 'week', 'month']).meta({ description: 'Unit of duration' }),
                })
                .meta({
                  description:
                    'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .max(3)
          .meta({
            description:
              'The whole new list of triggers, 1 to 3 trigger objects, each type at most once. A trigger with the integer `id` that `GET /automation/workflows/{workflowId}` returned keeps that trigger; a trigger without `id` (or with a text label) is new; a stored trigger the body leaves out is removed. Ids are never reused. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
          }),
        steps: z
          .array(
            z.strictObject({
              id: z
                .union([z.int(), z.string()])
                .meta({
                  description:
                    'The integer id of an existing step, as `GET /automation/workflows/{workflowId}` returns it, keeps that step; a text label (1 to 32 letters, digits, _ or -) adds a new step. Unique in the request. A label written as a whole number, such as "3", is not a label: it is the id 3, which names the existing step 3, or is refused with `unknown_step_id` when the workflow has no step 3.',
                  examples: [3],
                }),
              type: z
                .enum([
                  'send_email',
                  'time_delay',
                  'add_to_list',
                  'remove_from_list',
                  'update_contact_attribute',
                  'call_webhook',
                  'send_sms',
                  'delete_contact',
                  'blocklist_contact',
                  'start_another_workflow',
                  'go_to_step',
                  'percentage_split',
                ])
                .meta({ description: 'Step type, as listed by `GET /automation/catalog`' }),
              next: z
                .union([z.int().nullable(), z.string().nullable()])
                .meta({
                  description:
                    'The id (integer) or label (text) of the step that runs after this one, or null for the last step. Always send it.',
                }),
              send_email: z
                .any()
                .meta({
                  description:
                    'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
                })
                .exactOptional(),
              time_delay: z
                .any()
                .meta({
                  description:
                    'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
                })
                .exactOptional(),
              add_to_list: z
                .any()
                .meta({
                  description:
                    'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                })
                .exactOptional(),
              remove_from_list: z
                .any()
                .meta({
                  description:
                    'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                })
                .exactOptional(),
              update_contact_attribute: z
                .any()
                .meta({
                  description:
                    'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
                })
                .exactOptional(),
              call_webhook: z
                .any()
                .meta({
                  description:
                    'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
                })
                .exactOptional(),
              send_sms: z
                .any()
                .meta({
                  description:
                    'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
                })
                .exactOptional(),
              delete_contact: z
                .any()
                .meta({
                  description:
                    'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
                })
                .exactOptional(),
              blocklist_contact: z
                .any()
                .meta({
                  description:
                    'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
                })
                .exactOptional(),
              start_another_workflow: z
                .any()
                .meta({
                  description:
                    'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
                })
                .exactOptional(),
              go_to_step: z
                .any()
                .meta({
                  description:
                    'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
                })
                .exactOptional(),
              percentage_split: z
                .any()
                .meta({
                  description:
                    'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .max(50)
          .meta({
            description:
              'The whole new chain of steps, 1 to 50 step objects: `{"id": <id or label>, "type": "<step type>", "<step type>": {<fields>}, "next": <id or label of the next step> or null}`. `id`: the integer id of an existing step, as `GET /automation/workflows/{workflowId}` returned it, keeps that step and the contacts waiting on it; a text label (letters, digits, _ or -, such as "reminder") adds a new step; a stored step the body leaves out is removed, and contacts waiting on it leave the automation. Ids are never reused: a new step always gets a new id, and a step sent with another type than the stored one is replaced by a new step. A send_email step sent with the template_id it already uses (as `GET /automation/workflows/{workflowId}` returns it) keeps its copy of the template; another template_id is copied again. Changing only the tags, frequency_cap, send_window, cc or bcc of a send_email step keeps its copy and updates those settings; this is refused (`unsupported_setting`) when the step\'s template is a saved template rather than the automation\'s own copy, or when it would overwrite a stored setting that `GET /automation/workflows/{workflowId}` does not return. A send_sms step sent with the template_id it already uses (as `GET /automation/workflows/{workflowId}` returns it) also keeps its copy. Unique ids; a step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
          }),
        version: z
          .string()
          .meta({
            description:
              'Required. The `version` that `GET /automation/workflows/{workflowId}` returned for this automation (with `format` request it is also inside `request`). An automation changed since that read is refused with 409 `version_conflict`.',
            examples: ['v1.b8ae68c34cca6767f93e7a371b35a9ec'],
          }),
        confirm_contact_exit: z
          .boolean()
          .meta({
            description:
              'Optional. True to accept that the contacts waiting on the steps this edit removes leave the automation (the count is in `impact` of a dry run). Without it, such an edit of an active or paused automation is refused with 409 `contacts_would_exit`.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the automation' })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'Status of the automation, unchanged by the edit' })
          .exactOptional(),
        version: z
          .string()
          .meta({
            description:
              'The new version, the one `GET /automation/workflows/{workflowId}` now returns; send it with the next edit',
          })
          .exactOptional(),
        warnings: z
          .array(
            z.object({
              path: z.string().exactOptional(),
              code: z.string().exactOptional(),
              message: z.string().exactOptional(),
              template_id: z.int().exactOptional(),
            }),
          )
          .meta({
            description:
              'Problems that do not block, each with `path`, `code`, `message` and, for template warnings, `template_id`. The codes of validation with `workflow_id`, plus: `template_already_copied` (a step kept its copy of a template, so later edits of the source are not used); `contacts_may_exit` (steps of an active or paused workflow were removed, returned even when no contact was waiting on them); `restricted_by_plan`, `not_available`, `event_not_found`, `list_not_found`, `segment_not_found`, `attribute_not_found`, `workflow_not_found` and `workflow_step_not_found` on a trigger or step the edit kept unchanged (create would refuse them); and `propagation_incomplete` (the change is saved but may take up to an hour to reach running contacts; sending the same edit again repairs it).',
          })
          .exactOptional(),
        changes: z
          .any()
          .meta({
            description:
              'What the edit did: `workflow` `{"name_changed", "description_changed", "reentry_changed"}`; `triggers` and `steps` each `{"kept", "changed", "added" [{ref, id, type}], "replaced" [{old_id, old_type, id, type}], "removed", "moved"}` (`moved` is a subset of `kept`: kept nodes now at another place in the chain); and `templates` `{"copied" [{step_id, source_template_id, template_id}], "kept" [{step_id, template_id}]}`',
          })
          .exactOptional(),
        impact: z
          .any()
          .meta({
            description:
              '`{"waiting_contacts", "steps": [{id, type, waiting_contacts}]}`: the contacts that were waiting on removed steps of an active or paused automation',
          })
          .exactOptional(),
        definition: AutomationWorkflowDefinitionSchema.meta({
          description:
            'The workflow after the edit, as `GET /automation/workflows/{workflowId}` returns it',
        }).exactOptional(),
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
      z.object({
        workflowId: z.coerce.bigint().pipe(z.int64().min(1n)),
        date_range: z.enum(['last_7_days', 'last_30_days', 'last_90_days']).exactOptional(),
        from_date: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
        include: z.literal('steps').exactOptional(),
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
      z.object({
        workflowId: z.coerce.bigint().pipe(z.int64().min(1n)),
        status: z
          .enum(['active', 'pause', 'inactive'])
          .meta({
            description:
              'active starts the automation for real contacts; pause stops new contacts from entering while the contacts already in it continue; inactive stops it, and every contact still in it leaves the automation',
          }),
      }),
    )
    .output(
      z.object({
        status: z.boolean().meta({ description: 'True when the status changed' }).exactOptional(),
        reason: z
          .string()
          .meta({ description: 'Why the status was not changed, when it was not' })
          .exactOptional(),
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
      z.object({
        type: z.enum(['classic', 'trigger']).exactOptional(),
        status: z
          .enum([
            'suspended',
            'archive',
            'sent',
            'queued',
            'draft',
            'inProcess',
            'inReview',
            'cancelling',
            'cancelled',
          ])
          .exactOptional(),
        statistics: z.enum(['globalStats', 'linksStats', 'statsByDomain']).exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        excludeHtmlContent: z
          .stringbool()
          .pipe(z.union([z.literal(true), z.literal(false)]))
          .exactOptional(),
        excludePdfAttachment: z
          .stringbool()
          .pipe(z.union([z.literal(true), z.literal(false)]))
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        campaigns: z
          .array(
            z.intersection(
              GetExtendedCampaignOverviewSchema,
              z.object({
                recipients: GetCampaignRecipientsSchema,
                shareLink: z
                  .url()
                  .meta({
                    description: 'Link to share the campaign on social medias',
                    examples: ['http://dhh.brevo.com/fhsgccc.html?t=9865448900'],
                  })
                  .exactOptional(),
                statistics: GetExtendedCampaignStatsSchema,
              }),
            ),
          )
          .exactOptional(),
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of Email campaigns retrieved', examples: [24] })
          .exactOptional(),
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
      z.object({
        abTesting: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
            examples: [true],
          })
          .exactOptional(),
        attachmentUrl: z
          .url()
          .meta({
            description:
              'Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
            examples: ['https://attachment.domain.com'],
          })
          .exactOptional(),
        emailExpirationDate: z
          .object({
            duration: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(3600n))
              .meta({
                description:
                  'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
                examples: [30],
              })
              .exactOptional(),
            unit: z
              .enum(['days', 'weeks', 'months'])
              .meta({ description: 'unit of the duration', examples: ['weeks'] })
              .exactOptional(),
          })
          .meta({
            description:
              'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy. Learn more about setting an email expiration date. For reference , ``https://help.brevo.com/hc/en-us/articles/4413566705298-Create-an-email-campaign``',
          })
          .exactOptional(),
        footer: z
          .string()
          .meta({ description: 'Footer of the email campaign', examples: ['[DEFAULT_FOOTER]'] })
          .exactOptional(),
        header: z
          .string()
          .meta({ description: 'Header of the email campaign', examples: ['[DEFAULT_HEADER]'] })
          .exactOptional(),
        htmlContent: z
          .string()
          .meta({
            description:
              '**Mandatory if htmlUrl and templateId are empty.** Body of the message (HTML). Must have more than 10 characters and be less than 1MB in size. Cannot be used together with `htmlUrl` or `templateId`.\n',
            examples: [
              '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
            ],
          })
          .exactOptional(),
        htmlUrl: z
          .url()
          .meta({
            description:
              '**Mandatory if htmlContent and templateId are empty.** URL to the message (HTML). Cannot be used together with `htmlContent` or `templateId`. For example: **https://html.domain.com**\n',
            examples: ['https://html.domain.com'],
          })
          .exactOptional(),
        increaseRate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(100n))
          .meta({
            description:
              '**Mandatory if ipWarmupEnable is set to true**. Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
            examples: [70],
          })
          .exactOptional(),
        initialQuota: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              '**Mandatory if ipWarmupEnable is set to true**. Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
            examples: [3000],
          })
          .exactOptional(),
        inlineImageActivation: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Use true to embedded the images in your email. Final size of the email should be less than **4MB**. Campaigns with embedded images can _not be sent to more than 5000 contacts_\n',
            examples: [true],
          })
          .exactOptional(),
        ipWarmupEnable: z
          .boolean()
          .default(false)
          .meta({
            description:
              '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
            examples: [true],
          })
          .exactOptional(),
        mirrorActive: z
          .boolean()
          .meta({ description: 'Use true to enable the mirror link', examples: [true] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the campaign', examples: ['Newsletter - May 2017'] }),
        params: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
            examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
          })
          .exactOptional(),
        previewText: z
          .string()
          .meta({
            description: 'Preview text or preheader of the email campaign',
            examples: ['Thanks for your order!'],
          })
          .exactOptional(),
        recipients: z
          .object({
            exclusionListIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [8] }),
              )
              .meta({ description: 'List ids to exclude from the campaign' })
              .exactOptional(),
            exclusionSegmentIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [13] }),
              )
              .meta({ description: 'Segment ids which have to be excluded from a campaign.\n' })
              .exactOptional(),
            listIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [32] }),
              )
              .meta({
                description:
                  '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
              })
              .exactOptional(),
            segmentIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [23] }),
              )
              .meta({
                description:
                  '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
              })
              .exactOptional(),
          })
          .meta({ description: 'Segment ids and List ids to include/exclude from campaign' })
          .exactOptional(),
        replyTo: z
          .email()
          .meta({
            description: 'Email on which the campaign recipients will be able to reply to',
            examples: ['support@myshop.com'],
          })
          .exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result**. If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part). For example: **2017-06-01T12:30:00+02:00**\n',
            examples: ['2017-06-01T12:30:00+02:00'],
          })
          .exactOptional(),
        sendAtBestTime: z
          .boolean()
          .default(false)
          .meta({
            description: 'Set this to true if you want to send your campaign at best time.',
            examples: [true],
          })
          .exactOptional(),
        sender: z
          .object({
            email: z
              .email()
              .meta({
                description:
                  'Sender email. Must be a valid email address. Cannot be used together with `id` in the same request.\n',
                examples: ['newsletter@myshop.com'],
              })
              .exactOptional(),
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Select the sender for the campaign on the basis of sender id. Cannot be used together with `email` in the same request. _In order to select a sender with a specific pool of IPs, dedicated IP users shall pass id (instead of email)._\n',
                examples: [3],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Sender Name', examples: ['Mary from MyShop'] })
              .exactOptional(),
          })
          .meta({
            description:
              'Sender details including id or email and name (optional). Only one of either Sender’s email or Sender’s ID shall be passed in one request at a time. Passing both `email` and `id` will result in an error. For example: **{"name":"xyz", "email":"example@abc.com"}** or **{"name":"xyz", "id":123}**\n',
          }),
        splitRule: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(50n))
          .meta({
            description:
              "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
            examples: [50],
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({
            description:
              'Subject of the campaign. **Mandatory if abTesting is false**. Ignored if abTesting is true.\n',
            examples: ['Discover the New Collection !'],
          })
          .exactOptional(),
        subjectA: z
          .string()
          .meta({
            description:
              'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
            examples: ['Discover the New Collection!'],
          })
          .exactOptional(),
        subjectB: z
          .string()
          .meta({
            description:
              'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
            examples: ['Want to discover the New Collection?'],
          })
          .exactOptional(),
        tag: z
          .string()
          .meta({ description: 'Tag of the campaign', examples: ['Newsletter'] })
          .exactOptional(),
        templateId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              '**Mandatory if htmlContent and htmlUrl are empty.** Id of the transactional email template with status _active_. Used to copy only its content fetched from htmlContent/htmlUrl to an email campaign for RSS feature. Cannot be used together with `htmlContent` or `htmlUrl`.\n',
          })
          .exactOptional(),
        toField: z
          .string()
          .meta({
            description:
              'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
            examples: ['{FNAME} {LNAME}'],
          })
          .exactOptional(),
        unsubscriptionPageId: z
          .string()
          .meta({
            description:
              'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page. If not entered, then the default unsubscription page will be used.\n',
            examples: ['62cbb7fabbe85021021aac52'],
          })
          .exactOptional(),
        updateFormId: z
          .string()
          .meta({
            description:
              '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form. If not entered, then the default update profile form will be used.\n',
            examples: ['6313436b9ad40e23b371d095'],
          })
          .exactOptional(),
        utmCampaign: z
          .string()
          .meta({
            description:
              'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
            examples: ['NL_05_2017'],
          })
          .exactOptional(),
        utmContent: z
          .string()
          .meta({
            description:
              'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
            examples: ['hero_button'],
          })
          .exactOptional(),
        utmId: z
          .string()
          .meta({
            description:
              "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
            examples: ['promo_042'],
          })
          .exactOptional(),
        utmMedium: z
          .string()
          .meta({
            description:
              "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
            examples: ['email'],
          })
          .exactOptional(),
        utmSource: z
          .string()
          .meta({
            description:
              "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
            examples: ['brevo'],
          })
          .exactOptional(),
        utmTerm: z
          .string()
          .meta({
            description:
              'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
            examples: ['summer_sale'],
          })
          .exactOptional(),
        winnerCriteria: z
          .enum(['open', 'click'])
          .meta({
            description:
              'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
            examples: ['open'],
          })
          .exactOptional(),
        winnerDelay: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(168n))
          .meta({
            description:
              'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
            examples: [50],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the object created', examples: [5] }),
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
      z.object({
        imageUrl: z
          .string()
          .meta({
            description:
              'The absolute url of the image (**no local file**). Maximum allowed size for image is **2MB**. Allowed extensions for images are: #### jpeg, jpg, png, bmp, gif.\n',
            examples: ['https://somedomain.com/image1.jpg'],
          }),
        name: z
          .string()
          .meta({
            description:
              'Name shown in your Brevo image gallery. Include the file extension, e.g. product-banner.png',
            examples: ['product-banner.png'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        url: z
          .string()
          .meta({
            description: 'URL of the image uploaded',
            examples: [
              'https://img.mailinblue.com/100000/images/rnb/original/62casdase8wewq9df1c2f27c.jpeg',
            ],
          })
          .exactOptional(),
      }),
    ),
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
      z.object({
        campaignId: z.coerce.bigint().pipe(z.int64()),
        statistics: z
          .enum(['globalStats', 'linksStats', 'statsByDomain', 'statsByDevice', 'statsByBrowser'])
          .exactOptional(),
        excludeHtmlContent: z
          .stringbool()
          .pipe(z.union([z.literal(true), z.literal(false)]))
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        GetExtendedCampaignOverviewSchema,
        z.object({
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
      z.object({
        campaignId: z.coerce.bigint().pipe(z.int64()),
        abTesting: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
            examples: [true],
          })
          .exactOptional(),
        attachmentUrl: z
          .url()
          .meta({
            description:
              "Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
            examples: ['https://attachment.domain.com'],
          })
          .exactOptional(),
        emailExpirationDate: z
          .object({
            duration: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(3600n))
              .meta({
                description:
                  'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
                examples: [30],
              })
              .exactOptional(),
            unit: z
              .enum(['days', 'weeks', 'months'])
              .meta({ description: 'unit of the duration', examples: ['weeks'] })
              .exactOptional(),
          })
          .meta({
            description:
              'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy.',
          })
          .exactOptional(),
        footer: z
          .string()
          .meta({ description: 'Footer of the email campaign', examples: ['[DEFAULT_FOOTER]'] })
          .exactOptional(),
        header: z
          .string()
          .meta({ description: 'Header of the email campaign', examples: ['[DEFAULT_HEADER]'] })
          .exactOptional(),
        htmlContent: z
          .string()
          .meta({
            description:
              'Body of the message (HTML version). If the campaign is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that campaign. **REQUIRED if htmlUrl is empty**\n',
            examples: [
              '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
            ],
          })
          .exactOptional(),
        htmlUrl: z
          .url()
          .meta({
            description:
              'Url which contents the body of the email message. **REQUIRED if htmlContent is empty**\n',
            examples: ['https://html.domain.com'],
          })
          .exactOptional(),
        increaseRate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(100n))
          .meta({
            description:
              'Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
            examples: [70],
          })
          .exactOptional(),
        initialQuota: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
            examples: [3000],
          })
          .exactOptional(),
        inlineImageActivation: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Status of inline image. inlineImageActivation = false means image can’t be embedded, & inlineImageActivation = true means image can be embedded, in the email. You cannot send a campaign of more than **4MB** with images embedded in the email. Campaigns with the images embedded in the email _must be sent to less than 5000 contacts_.\n',
            examples: [true],
          })
          .exactOptional(),
        ipWarmupEnable: z
          .boolean()
          .default(false)
          .meta({
            description:
              '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
            examples: [true],
          })
          .exactOptional(),
        mirrorActive: z
          .boolean()
          .meta({
            description:
              'Status of mirror links in campaign. mirrorActive = false means mirror links are deactivated, & mirrorActive = true means mirror links are activated, in the campaign',
            examples: [true],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the campaign', examples: ['Newsletter - May 2017'] })
          .exactOptional(),
        params: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
            examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
          })
          .exactOptional(),
        previewText: z
          .string()
          .meta({
            description: 'Preview text or preheader of the email campaign',
            examples: ['Thanks for your order!'],
          })
          .exactOptional(),
        recipients: z
          .object({
            exclusionListIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [8] }),
              )
              .meta({ description: 'List ids which have to be excluded from a campaign' })
              .exactOptional(),
            exclusionSegmentIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [13] }),
              )
              .meta({ description: 'Segment ids which have to be excluded from a campaign.\n' })
              .exactOptional(),
            listIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [32] }),
              )
              .meta({
                description:
                  'Lists Ids to send the campaign to. **Campaign should only be updated with listIds if listIds were used to create it. REQUIRED if already not present in campaign and scheduledAt is not empty**\n',
              })
              .exactOptional(),
            segmentIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [23] }),
              )
              .meta({
                description:
                  '**Mandatory if listIds are not used. Campaign should only be updated with segmentIds if segmentIds were used to create it.** Segment ids to send the campaign to.\n',
              })
              .exactOptional(),
          })
          .meta({ description: 'Segment ids and List ids to include/exclude from campaign' })
          .exactOptional(),
        recurring: z
          .boolean()
          .default(false)
          .meta({
            description:
              '**FOR TRIGGER ONLY !** Type of trigger campaign.recurring = false means contact can receive the same Trigger campaign only once, & recurring = true means contact can receive the same Trigger campaign several times\n',
            examples: [false],
          })
          .exactOptional(),
        replyTo: z
          .email()
          .meta({
            description: 'Email on which campaign recipients will be able to reply to',
            examples: ['support@myshop.com'],
          })
          .exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.** If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part).\n',
            examples: ['2017-06-01T12:30:00+02:00'],
          })
          .exactOptional(),
        sendAtBestTime: z
          .boolean()
          .meta({
            description:
              'Set this to true if you want to send your campaign at best time. Note:- **if true, warmup ip will be disabled.**\n',
            examples: [true],
          })
          .exactOptional(),
        sender: z
          .object({
            email: z
              .email()
              .meta({
                description: 'Sender email from which the campaign emails are sent',
                examples: ['newsletter@myshop.com'],
              })
              .exactOptional(),
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Select the sender for the campaign on the basis of sender id. **In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)**.\n',
                examples: [3],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description: 'Sender Name from which the campaign emails are sent',
                examples: ['Mary from MyShop'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Sender details including id or email and name (optional). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
          })
          .exactOptional(),
        splitRule: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(50n))
          .meta({
            description:
              "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
            examples: [50],
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({
            description: 'Subject of the campaign',
            examples: ['Discover the New Collection !'],
          })
          .exactOptional(),
        subjectA: z
          .string()
          .meta({
            description:
              'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
            examples: ['Discover the New Collection!'],
          })
          .exactOptional(),
        subjectB: z
          .string()
          .meta({
            description:
              'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
            examples: ['Want to discover the New Collection?'],
          })
          .exactOptional(),
        tag: z
          .string()
          .meta({ description: 'Tag of the campaign', examples: ['Newsletter'] })
          .exactOptional(),
        toField: z
          .string()
          .meta({
            description:
              'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
            examples: ['{FNAME} {LNAME}'],
          })
          .exactOptional(),
        unsubscriptionPageId: z
          .string()
          .meta({
            description:
              'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page.\n',
            examples: ['62cbb7fabbe85021021aac52'],
          })
          .exactOptional(),
        updateFormId: z
          .string()
          .meta({
            description:
              '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form.\n',
            examples: ['6313436b9ad40e23b371d095'],
          })
          .exactOptional(),
        utmCampaign: z
          .string()
          .meta({
            description:
              'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
            examples: ['NL_05_2017'],
          })
          .exactOptional(),
        utmContent: z
          .string()
          .meta({
            description:
              'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
            examples: ['hero_button'],
          })
          .exactOptional(),
        utmId: z
          .string()
          .meta({
            description:
              "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
            examples: ['promo_042'],
          })
          .exactOptional(),
        utmMedium: z
          .string()
          .meta({
            description:
              "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
            examples: ['email'],
          })
          .exactOptional(),
        utmSource: z
          .string()
          .meta({
            description:
              "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
            examples: ['brevo'],
          })
          .exactOptional(),
        utmTerm: z
          .string()
          .meta({
            description:
              'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
            examples: ['summer_sale'],
          })
          .exactOptional(),
        winnerCriteria: z
          .enum(['open', 'click'])
          .meta({
            description:
              'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
            examples: ['open'],
          })
          .exactOptional(),
        winnerDelay: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(168n))
          .meta({
            description:
              'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
            examples: [50],
          })
          .exactOptional(),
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
    .input(z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) })),
  getEmailCampaignsCampaignIdAbTestCampaignResult: oc
    .route({
      method: 'GET',
      path: '/emailCampaigns/{campaignId}/abTestCampaignResult',
      tags: ['Email Campaigns'],
      summary: 'Get an A/B test email campaign results',
      description: 'Obtain winning version of an A/B test email campaign',
      successDescription: 'A/B test email campaign Result',
    })
    .input(z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }))
    .output(
      z.object({
        clickRate: z
          .string()
          .meta({ description: 'Click rate for current winning version', examples: ['70%'] })
          .exactOptional(),
        clickedLinks: z
          .object({
            'Version A': AbTestVersionClicksSchema,
            'Version B': AbTestVersionClicksSchema,
          })
          .exactOptional(),
        openRate: z
          .string()
          .meta({ description: 'Open rate for current winning version', examples: ['70%'] })
          .exactOptional(),
        statistics: z
          .object({
            clicks: AbTestVersionStatsSchema,
            complaints: AbTestVersionStatsSchema,
            hardBounces: AbTestVersionStatsSchema,
            openers: AbTestVersionStatsSchema,
            softBounces: AbTestVersionStatsSchema,
            unsubscribed: AbTestVersionStatsSchema,
          })
          .exactOptional(),
        winningCriteria: z
          .enum(['Open', 'Click'])
          .meta({
            description: 'Criteria chosen for winning version (Open/Click)',
            examples: ['Open'],
          })
          .exactOptional(),
        winningSubjectLine: z
          .string()
          .meta({
            description: 'Subject Line of current winning version',
            examples: ['Subject Line A'],
          })
          .exactOptional(),
        winningVersion: z
          .enum(['notAvailable', 'pending', 'tie', 'A', 'B'])
          .meta({
            description:
              'Winning Campaign Info. pending = Campaign has been picked for sending and winning version is yet to be decided, tie = A tie happened between both the versions, notAvailable = Campaign has not yet been picked for sending.',
            examples: ['A'],
          })
          .exactOptional(),
        winningVersionRate: z
          .string()
          .meta({ description: 'Open/Click rate for the winner version', examples: ['70%'] })
          .exactOptional(),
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
      z.object({
        campaignId: z.coerce.bigint().pipe(z.int64()),
        notifyURL: z
          .url()
          .meta({
            description:
              'Webhook called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
            examples: ['http://requestb.in/173lyyx1'],
          })
          .exactOptional(),
        recipientsType: z
          .enum([
            'all',
            'nonClickers',
            'nonOpeners',
            'clickers',
            'openers',
            'softBounces',
            'hardBounces',
            'unsubscribed',
          ])
          .meta({
            description: 'Type of recipients to export for a campaign',
            examples: ['openers'],
          }),
      }),
    )
    .output(
      z.object({
        processId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the process created', examples: [78] }),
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
    .input(z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) })),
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
      z.object({
        campaignId: z.coerce.bigint().pipe(z.int64()),
        email: z
          .object({
            body: z
              .string()
              .meta({
                description: 'Custom text message to be presented in the report email.',
                examples: ['Please find attached the report of our last email campaign.'],
              }),
            to: z
              .array(
                z
                  .email()
                  .meta({
                    description: 'Email address of the recipient',
                    examples: ['jim.suehan@example.com'],
                  }),
              )
              .meta({ description: 'Email addresses of the recipients' }),
          })
          .meta({ description: 'Custom attributes for the report email.' }),
        language: z
          .enum(['fr', 'es', 'pt', 'it', 'de', 'en'])
          .default('fr')
          .meta({
            description: 'Language of email content for campaign report sending.',
            examples: ['en'],
          })
          .exactOptional(),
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
      z.object({
        campaignId: z.coerce.bigint().pipe(z.int64()),
        emailTo: z
          .array(
            z
              .email()
              .meta({
                description: 'Email addres of the recipient',
                examples: ['helen.jurger@example.com'],
              }),
          )
          .meta({
            description:
              'List of the email addresses of the recipients whom you wish to send the test mail. _If left empty, the test mail will be sent to your entire test list. You can not send more than 50 test emails per day_.\n',
          })
          .exactOptional(),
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
    .input(z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }))
    .output(
      z.object({
        sharedUrl: z
          .url()
          .meta({
            description:
              'A unique URL for the email campaign or transactional template. This URL can be shared with other Brevo users.',
            examples: [
              'https://my.brevo.com/pt2YU7R5W_guXlowgumy_VX4pFsKu._zd0Gjj96x1_GMmzc1Qps5ZIpj6nx-',
            ],
          }),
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
      z.object({
        campaignId: z.coerce.bigint().pipe(z.int64()),
        status: z
          .enum([
            'suspended',
            'archive',
            'darchive',
            'sent',
            'queued',
            'replicate',
            'replicateTemplate',
            'cancel',
            'draft',
          ])
          .meta({
            description:
              'Note:- **replicateTemplate** status will be available **only for template type campaigns.**\n',
          })
          .exactOptional(),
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
      z.object({
        status: z
          .enum(['suspended', 'archive', 'sent', 'queued', 'draft', 'inProcess'])
          .exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(500n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        campaigns: z
          .array(
            z.intersection(
              GetSmsCampaignOverviewSchema,
              z.object({
                recipients: GetCampaignRecipientsSchema,
                statistics: GetSmsCampaignStatsSchema,
              }),
            ),
          )
          .exactOptional(),
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of SMS campaigns retrieved', examples: [12] })
          .exactOptional(),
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
      z.object({
        content: z
          .string()
          .meta({
            description:
              'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS.\n',
            examples: ['Get a discount by visiting our NY store and saying : Happy Spring!'],
          }),
        name: z
          .string()
          .meta({ description: 'Name of the campaign', examples: ['Spring Promo Code'] }),
        organisationPrefix: z
          .string()
          .meta({
            description:
              'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
            examples: ['MyCompany'],
          })
          .exactOptional(),
        recipients: z
          .object({
            exclusionListIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'List Id to exclude from the campaign', examples: [15] }),
              )
              .meta({ description: 'List ids which have to be excluded from a campaign' })
              .exactOptional(),
            listIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'List Id to send the campaign to', examples: [54] }),
              )
              .meta({
                description:
                  'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
              }),
          })
          .exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
            examples: ['2017-05-05T12:30:00+02:00'],
          })
          .exactOptional(),
        sender: z
          .string()
          .max(15)
          .meta({
            description:
              'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
            examples: ['MyShop'],
          }),
        unicodeEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
            examples: [true],
          })
          .exactOptional(),
        unsubscribeInstruction: z
          .string()
          .meta({
            description:
              'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
            examples: ['send Stop if you want to unsubscribe.'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the object created', examples: [5] }),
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
    .input(z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }))
    .output(
      z.intersection(
        GetSmsCampaignOverviewSchema,
        z.object({
          recipients: z
            .object({
              exclusionLists: z
                .array(
                  z.object({
                    id: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'ID of the exclusion list', examples: [13] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({
                        description: 'Name of the exclusion list',
                        examples: ['Exclusion List'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              lists: z
                .array(
                  z.object({
                    id: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'ID of the list', examples: [21] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Name of the list', examples: ['Main List'] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description:
                'Recipients of the SMS campaign. For a single campaign, lists and exclusion lists are returned as objects with id and name.',
            }),
          statistics: GetSmsCampaignStatsSchema,
          tags: z
            .array(z.string().meta({ description: 'Tag name', examples: ['promo'] }))
            .meta({
              description:
                'Tags (labels) associated with the SMS campaign. Only available when retrieving a single campaign.',
            })
            .exactOptional(),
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
      z.object({
        campaignId: z.coerce.bigint().pipe(z.int64()),
        content: z
          .string()
          .meta({
            description:
              'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS\n',
            examples: ['Get a discount by visiting our NY store and saying : Happy Spring!'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the campaign', examples: ['Spring Promo Code'] })
          .exactOptional(),
        organisationPrefix: z
          .string()
          .meta({
            description:
              'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
            examples: ['MyCompany'],
          })
          .exactOptional(),
        recipients: z
          .object({
            exclusionListIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'List Id to exclude from the campaign', examples: [15] }),
              )
              .meta({ description: 'List ids which have to be excluded from a campaign' })
              .exactOptional(),
            listIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'List Id to send the campaign to', examples: [54] }),
              )
              .meta({
                description:
                  'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
              }),
          })
          .exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
            examples: ['2017-05-05T12:30:00+02:00'],
          })
          .exactOptional(),
        sender: z
          .string()
          .max(15)
          .meta({
            description:
              'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
            examples: ['MyShop'],
          })
          .exactOptional(),
        unicodeEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
            examples: [true],
          })
          .exactOptional(),
        unsubscribeInstruction: z
          .string()
          .meta({
            description:
              'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
            examples: ['send Stop if you want to unsubscribe.'],
          })
          .exactOptional(),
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
    .input(z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) })),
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
      z.object({
        campaignId: z.coerce.bigint().pipe(z.int64()),
        notifyURL: z
          .url()
          .meta({
            description:
              'URL that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
            examples: ['http://requestb.in/173lyyx1'],
          })
          .exactOptional(),
        recipientsType: z
          .enum(['all', 'delivered', 'answered', 'softBounces', 'hardBounces', 'unsubscribed'])
          .meta({
            description: 'Filter the recipients based on how they interacted with the campaign',
            examples: ['answered'],
          }),
      }),
    )
    .output(
      z.object({
        processId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the process created', examples: [78] }),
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
    .input(z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) })),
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
      z.object({
        campaignId: z.coerce.bigint().pipe(z.int64()),
        email: z
          .object({
            body: z
              .string()
              .meta({
                description: 'Custom text message to be presented in the report email.',
                examples: ['Please find attached the report of our last email campaign.'],
              }),
            to: z
              .array(
                z
                  .email()
                  .meta({
                    description: 'Email address of the recipient',
                    examples: ['jim.suehan@example.com'],
                  }),
              )
              .meta({ description: 'Email addresses of the recipients' }),
          })
          .meta({ description: 'Custom attributes for the report email.' }),
        language: z
          .enum(['fr', 'es', 'pt', 'it', 'de', 'en'])
          .default('fr')
          .meta({
            description: 'Language of email content for campaign report sending.',
            examples: ['en'],
          })
          .exactOptional(),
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
      z.object({
        campaignId: z.coerce.bigint().pipe(z.int64()),
        phoneNumber: z
          .string()
          .meta({
            description:
              'Mobile number of the recipient with the country code. This number **must belong to one of your contacts in Brevo account and must not be blacklisted**\n',
            examples: ['33689965433'],
          })
          .exactOptional(),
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
      z.object({
        campaignId: z.coerce.bigint().pipe(z.int64()),
        status: z
          .enum([
            'suspended',
            'archive',
            'darchive',
            'sent',
            'queued',
            'replicate',
            'replicateTemplate',
            'cancel',
            'draft',
          ])
          .meta({
            description:
              'Note:- **replicateTemplate** status will be available **only for template type campaigns.**\n',
          })
          .exactOptional(),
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
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        campaigns: z
          .array(
            z.object({
              campaignName: z
                .string()
                .meta({
                  description: 'Name of the WhatsApp Campaign',
                  examples: ['Test Campaign'],
                }),
              campaignStatus: z
                .enum([
                  'draft',
                  'scheduled',
                  'pending',
                  'approved',
                  'running',
                  'suspended',
                  'rejected',
                  'sent',
                ])
                .meta({ description: 'Status of the Whatsapp Campaign', examples: ['draft'] }),
              createdAt: z
                .string()
                .meta({
                  description:
                    'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                  examples: ['2017-06-01T12:30:00Z'],
                }),
              errorReason: z
                .string()
                .meta({ description: 'Error Reason associated with the WhatsApp campaign sending' })
                .exactOptional(),
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'ID of the WhatsApp Campaign', examples: [1672035851100690] }),
              invalidatedContacts: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Count of invalidated contacts', examples: [0] })
                .exactOptional(),
              modifiedAt: z
                .string()
                .meta({
                  description:
                    'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                  examples: ['2017-05-01T12:30:00Z'],
                }),
              readPercentage: z
                .float32()
                .meta({
                  description: 'Read percentage of the the whatsapp campaign created',
                  examples: [28.57],
                })
                .exactOptional(),
              scheduledAt: z
                .string()
                .meta({
                  description:
                    'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
                  examples: ['2017-06-01T12:30:00Z'],
                }),
              stats: WhatsappCampStatsSchema.exactOptional(),
              templateId: z
                .string()
                .meta({ description: 'Id of the WhatsApp template', examples: [637660278078655] }),
            }),
          )
          .exactOptional(),
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of WhatsApp campaigns retrieved', examples: [40] })
          .exactOptional(),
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
      z.object({
        name: z
          .string()
          .meta({
            description: 'Name of the WhatsApp campaign creation',
            examples: ['Test Campaign'],
          }),
        recipients: z
          .object({
            excludedListIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [8] }),
              )
              .meta({ description: 'List ids to exclude from the campaign' })
              .exactOptional(),
            listIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [32] }),
              )
              .meta({
                description:
                  '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
              })
              .exactOptional(),
            segments: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [23] }),
              )
              .meta({
                description:
                  '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
              })
              .exactOptional(),
          })
          .meta({ description: 'Segment ids and List ids to include/exclude from campaign' }),
        scheduledAt: z
          .string()
          .meta({
            description:
              'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00**\n',
            examples: ['2017-06-01T12:30:00+02:00'],
          }),
        templateId: z
          .int()
          .meta({
            description: 'Id of the WhatsApp template in **approved** state',
            examples: [19],
          }),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the object created', examples: [5] }),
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
      z.object({
        businessStatus: z
          .string()
          .meta({
            description: 'Verification status information of the Business account',
            examples: ['verified'],
          })
          .exactOptional(),
        phoneNumberNameStatus: z
          .enum(['APPROVED', 'PENDING', 'REJECTED'])
          .meta({
            description: 'Status of the name associated with WhatsApp Phone number',
            examples: ['APPROVED'],
          })
          .exactOptional(),
        phoneNumberQuality: z
          .enum(['GREEN', 'YELLOW', 'RED'])
          .meta({
            description:
              'Quality status of phone number associated with WhatsApp account. There are three quality ratings. example - **High (GREEN) , Medium (YELLOW) and Low(RED)**',
            examples: ['GREEN'],
          })
          .exactOptional(),
        sendingLimit: z
          .string()
          .meta({ description: 'Sending limit of the WhatsApp account', examples: ['TIER_1K'] })
          .exactOptional(),
        whatsappBusinessAccountId: z
          .string()
          .meta({ description: 'Id of the WhatsApp business account', examples: [105569359072383] })
          .exactOptional(),
        whatsappBusinessAccountStatus: z
          .enum(['APPROVED', 'PENDING', 'REJECTED'])
          .meta({
            description: 'Status information related to WhatsApp Api account',
            examples: ['APPROVED'],
          })
          .exactOptional(),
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
      z.object({
        bodyText: z
          .string()
          .meta({
            description: 'Body of the template. **Maximum allowed characters are 1024**',
            examples: ['making it look like readable English'],
          }),
        category: z
          .enum(['MARKETING', 'UTILITY'])
          .meta({ description: 'Category of the template', examples: ['MARKETING'] }),
        headerText: z
          .string()
          .meta({
            description:
              'Text content of the header in the template.  **Maximum allowed characters are 45** **Use this field to add text content in template header and if mediaUrl is empty**\n',
            examples: ['Test WhatsApp campaign'],
          })
          .exactOptional(),
        language: z
          .string()
          .meta({
            description: 'Language of the template. For Example :\n**en** for English\n',
            examples: ['en'],
          }),
        mediaUrl: z
          .string()
          .meta({
            description:
              'Absolute url of the media file **(no local file)** for the header. **Use this field in you want to add media in Template header and headerText is empty** Allowed extensions for media files are: #### jpeg | png | mp4 | pdf\n',
            examples: ['https://attachment.domain.com'],
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the template', examples: ['Test template'] }),
        source: z
          .enum(['Automation', 'Conversations'])
          .meta({ description: 'source of the template' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the object created', examples: [5] }),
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
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        source: z.enum(['Automation', 'Conversations']).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of whatsApp templates retrieved', examples: [24] })
          .exactOptional(),
        templates: z
          .array(
            z.object({
              category: z
                .string()
                .meta({ description: 'category of the template', examples: ['MARKETING'] }),
              createdAt: z
                .string()
                .meta({
                  description:
                    'Creation UTC date-time of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                  examples: ['2017-06-01T12:30:00Z'],
                }),
              errorReason: z
                .string()
                .meta({ description: 'Error reason in the template creation', examples: ['NONE'] })
                .exactOptional(),
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'ID of the whatsApp template', examples: [235] }),
              language: z
                .string()
                .meta({ description: 'Language in which template exists', examples: ['en'] }),
              modifiedAt: z
                .string()
                .meta({
                  description:
                    'UTC date-time of last modification of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                  examples: ['2017-05-01T12:30:00Z'],
                }),
              name: z
                .string()
                .meta({
                  description: 'Name of the whatsApp template',
                  examples: ['Test template'],
                }),
              status: z
                .string()
                .meta({ description: 'Status of the whatsApp template', examples: ['approved'] }),
              type: z
                .string()
                .meta({ description: 'Type of the whatsApp template', examples: ['whatsapp'] }),
            }),
          )
          .exactOptional(),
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
    .input(z.object({ templateId: z.coerce.bigint().pipe(z.int64()) })),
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
    .input(z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }))
    .output(
      z.object({
        campaignName: z
          .string()
          .meta({ description: 'Name of the WhatsApp Campaign', examples: ['Test Campaign'] }),
        campaignStatus: z
          .enum([
            'draft',
            'scheduled',
            'pending',
            'approved',
            'running',
            'suspended',
            'rejected',
            'sent',
          ])
          .meta({ description: 'Status of the WhatsApp Campaign', examples: ['draft'] }),
        createdAt: z
          .string()
          .meta({
            description:
              'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
            examples: ['2017-06-01T12:30:00Z'],
          }),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the WhatsApp Campaign', examples: [1672035851100690] }),
        modifiedAt: z
          .string()
          .meta({
            description:
              'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
            examples: ['2017-05-01T12:30:00Z'],
          }),
        scheduledAt: z
          .string()
          .meta({
            description:
              'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
            examples: ['2017-06-01T12:30:00Z'],
          })
          .exactOptional(),
        recipients: z
          .object({
            excludedLists: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [45] }),
              )
              .meta({ description: 'List of excluded list IDs' })
              .exactOptional(),
            includedLists: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [22] }),
              )
              .meta({ description: 'List of included list IDs' })
              .exactOptional(),
            segments: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [23] }),
              )
              .meta({ description: 'List of segment IDs' })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'Type of recipients (list or segment)', examples: ['list'] })
              .exactOptional(),
          })
          .meta({ description: 'Recipients of the WhatsApp Campaign' }),
        senderNumber: z
          .string()
          .meta({ description: 'Sender of the WhatsApp Campaign', examples: [9368207029] }),
        stats: WhatsappCampStatsSchema.exactOptional(),
        template: z.object({
          body_variables: z
            .array(VariablesItemsSchema)
            .meta({ description: 'array of variables item variables' })
            .exactOptional(),
          button_type: z
            .string()
            .meta({ examples: ['QUICK_REPLIES'] })
            .exactOptional(),
          category: z
            .string()
            .meta({ description: 'description of the template', examples: ['Marketing'] })
            .exactOptional(),
          components: z
            .array(
              z.object({
                text: z
                  .string()
                  .meta({ examples: ['Life is a long lesson in humility'] })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({ examples: ['BODY'] })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'array of component item objects' })
            .exactOptional(),
          contains_button: z
            .boolean()
            .meta({ examples: [false] })
            .exactOptional(),
          display_header: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          header_type: z
            .string()
            .meta({ description: 'type of header', examples: ['text'] })
            .exactOptional(),
          header_variables: z
            .array(VariablesItemsSchema)
            .meta({ description: 'array of variables item object' })
            .exactOptional(),
          hide_footer: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          language: z
            .string()
            .meta({ description: 'language of the template', examples: ['en_GB'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'name of the template', examples: ['wta107'] })
            .exactOptional(),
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
      z.object({
        campaignId: z.coerce.bigint().pipe(z.int64()),
        campaignName: z
          .string()
          .meta({ description: 'Name of the campaign', examples: ['Test WhatsApp'] })
          .exactOptional(),
        campaignStatus: z
          .enum(['scheduled', 'suspended'])
          .default('scheduled')
          .meta({ description: 'Status of the campaign', examples: ['scheduled'] })
          .exactOptional(),
        recipients: z
          .object({
            excludedListIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [8] }),
              )
              .meta({ description: 'List ids to exclude from the campaign' })
              .exactOptional(),
            listIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [32] }),
              )
              .meta({
                description:
                  '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
              })
              .exactOptional(),
            segments: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [23] }),
              )
              .meta({
                description:
                  '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
              })
              .exactOptional(),
          })
          .meta({ description: 'Segment ids and List ids to include/exclude from campaign' })
          .exactOptional(),
        rescheduleFor: z
          .string()
          .meta({
            description:
              'Reschedule the sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of campaign. **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00** Use this field to update the scheduledAt of any existing draft or scheduled WhatsApp campaign.\n',
            examples: ['2017-06-01T12:30:00+02:00'],
          })
          .exactOptional(),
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
    .input(z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) })),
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
      z.object({
        'filters[attributes.name]': z.string().exactOptional(),
        linkedContactsIds: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        linkedDealsIds: z.string().exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          items: z.array(CompanySchema).meta({ description: 'List of companies' }).exactOptional(),
        })
        .meta({ description: 'List of companies' }),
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
      z.object({
        attributes: z
          .object({})
          .meta({
            description: 'Attributes for company creation',
            examples: [
              {
                domain: 'https://example.com',
                industry: 'Fabric',
                owner: '60e68d60582a3b006f524197',
              },
            ],
          })
          .exactOptional(),
        countryCode: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Country code if phone_number is passed in attributes.',
            examples: [91],
          })
          .exactOptional(),
        linkedContactsIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({ description: 'Contact ids to be linked with company', examples: [[1, 2, 3]] })
          .exactOptional(),
        linkedDealsIds: z
          .array(z.string())
          .meta({
            description: 'Deal ids to be linked with company',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of company', examples: ['company'] }),
      }),
    )
    .output(
      z
        .object({
          id: z
            .string()
            .meta({ description: 'Unique company id', examples: ['61a5cd07ca1347c82306ad06'] }),
        })
        .meta({ description: 'Created company id' }),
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
      z.object({
        processId: z
          .int()
          .meta({ description: 'The ID of the import process', examples: [50] })
          .exactOptional(),
      }),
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
      z.object({
        id: z.string(),
        linkContactIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Contact ids for contacts to be linked with company',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        linkDealsIds: z
          .array(z.string())
          .meta({
            description: 'Deal ids for deals to be linked with company',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        unlinkContactIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Contact ids for contacts to be unlinked from company',
            examples: [[4, 5, 6]],
          })
          .exactOptional(),
        unlinkDealsIds: z
          .array(z.string())
          .meta({
            description: 'Deal ids for deals to be unlinked from company',
            examples: [
              ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
            ],
          })
          .exactOptional(),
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
    .input(z.object({ id: z.string() }))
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
    .input(z.object({ id: z.string() })),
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
      z.object({
        id: z.string(),
        attributes: z
          .object({})
          .meta({
            description: 'Attributes for company update',
            examples: [
              {
                category: 'label_2',
                date: '2022-05-04T00:00:00+05:30',
                domain: 'xyz',
                industry: 'flipkart',
                number_of_contacts: 1,
                number_of_employees: 100,
                owner: '5b1a17d914b73d35a76ca0c7',
                phone_number: '81718441912',
                revenue: 10000.34222,
              },
            ],
          })
          .exactOptional(),
        countryCode: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Country code if phone_number is passed in attributes.',
            examples: [91],
          })
          .exactOptional(),
        linkedContactsIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description:
              'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        linkedDealsIds: z
          .array(z.string())
          .meta({
            description:
              'Warning - Using PATCH on linkedDealsIds replaces the list of linked deals. Omitted IDs will be removed.',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of company', examples: ['company'] })
          .exactOptional(),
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
      z.object({
        attributeType: z
          .enum(['text', 'user', 'number', 'single-select', 'date', 'boolean', 'multi-choice'])
          .meta({
            description: 'The type of attribute (must be one of the defined enums)',
            examples: ['single-select'],
          }),
        description: z
          .string()
          .meta({
            description: 'A description of the attribute',
            examples: ['This is a sample attribute description.'],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description: 'The label for the attribute (max 50 characters, cannot be empty)',
            examples: ['Attribute Label'],
          }),
        objectType: z
          .enum(['companies', 'deals'])
          .meta({
            description:
              'The type of object the attribute belongs to. Must be either `companies` or `deals`.',
            examples: ['companies'],
          }),
        optionsLabels: z
          .array(z.string())
          .meta({
            description: 'Options for multi-choice or single-select attributes',
            examples: [['Option 1', 'Option 2', 'Option 3']],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .string()
          .meta({
            description: 'Unique ID of the created attribute',
            examples: ['61a5cd07ca1347c82306ad07'],
          }),
      }),
    ),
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
    .input(z.object({ id: z.string() })),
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
      z.object({
        id: z.string(),
        label: z
          .string()
          .meta({ description: 'Attribute display label', examples: ['New label'] })
          .exactOptional(),
        optionsLabels: z
          .array(
            z.strictObject({
              key: z
                .string()
                .meta({ description: 'Internal option identifier', examples: ['value_1'] }),
              value: z
                .string()
                .meta({ description: 'Display label for the option', examples: ['Updated value'] }),
            }),
          )
          .meta({ description: 'Updated labels for selectable options' })
          .exactOptional(),
        objectType: z
          .enum(['companies', 'deals'])
          .meta({
            description:
              'The type of object the attribute belongs to, it cannot be updated after creation',
            examples: ['companies'],
          })
          .exactOptional(),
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
      z
        .array(
          z
            .object({
              internalName: z
                .string()
                .meta({ description: 'Internal name of the attribute', examples: ['name'] })
                .exactOptional(),
              attributeTypeName: z
                .string()
                .meta({ description: 'Type of the attribute', examples: ['text'] })
                .exactOptional(),
              label: z
                .string()
                .meta({ description: 'Display label of the attribute', examples: ['Company Name'] })
                .exactOptional(),
              attributeOptions: z
                .array(
                  z.object({
                    key: z
                      .string()
                      .meta({ examples: ['custom key'] })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({ examples: ['custom label'] })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Options for single-select or multi-choice attributes' })
                .exactOptional(),
              isRequired: z
                .boolean()
                .meta({ description: 'Whether this attribute is required', examples: [true] })
                .exactOptional(),
              isValueReadonly: z
                .boolean()
                .meta({
                  description: 'Whether this attribute value is read-only',
                  examples: [false],
                })
                .exactOptional(),
            })
            .meta({ description: 'Company attribute details' }),
        )
        .meta({ description: 'List of company attributes' }),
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
      z
        .array(
          z
            .object({
              internalName: z
                .string()
                .meta({ description: 'Internal name of the attribute', examples: ['deal_name'] })
                .exactOptional(),
              attributeTypeName: z
                .string()
                .meta({ description: 'Type of the attribute', examples: ['text'] })
                .exactOptional(),
              label: z
                .string()
                .meta({ description: 'Display label of the attribute', examples: ['Deal Name'] })
                .exactOptional(),
              attributeOptions: z
                .array(
                  z.object({
                    key: z
                      .string()
                      .meta({ examples: ['custom key'] })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({ examples: ['custom label'] })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Options for single-select or multi-choice attributes' })
                .exactOptional(),
              isRequired: z
                .boolean()
                .meta({ description: 'Whether this attribute is required', examples: [true] })
                .exactOptional(),
              isValueReadonly: z
                .boolean()
                .meta({
                  description: 'Whether this attribute value is read-only',
                  examples: [false],
                })
                .exactOptional(),
            })
            .meta({ description: 'Deal attribute details' }),
        )
        .meta({ description: 'List of deal attributes' }),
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
      z.object({
        'filters[attributes.deal_name]': z.string().exactOptional(),
        'filters[attributes.deal_owner]': z.string().exactOptional(),
        'filters[attributes.deal_stage]': z.string().exactOptional(),
        'filters[attributes.pipeline]': z.string().exactOptional(),
        'filters[linkedCompaniesIds]': z.string().exactOptional(),
        'filters[linkedContactsIds]': z.string().exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).default(50n).exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          items: z.array(DealSchema).meta({ description: 'List of deals' }).exactOptional(),
        })
        .meta({ description: 'List of Deals' }),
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
      z.object({
        attributes: z
          .object({})
          .meta({
            description:
              'Attributes for deal creation To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you want to create a deal on a specific pipeline and stage you can use the following attributes `pipeline` and `deal_stage`. Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
            examples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }],
          })
          .exactOptional(),
        linkedCompaniesIds: z
          .array(z.string())
          .meta({
            description: 'Company ids to be linked with deal',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        linkedContactsIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({ description: 'Contact ids to be linked with deal', examples: [[1, 2, 3]] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of deal', examples: ['Deal: Connect with company'] }),
      }),
    )
    .output(
      z
        .object({
          id: z
            .string()
            .meta({ description: 'Unique deal id', examples: ['61a5cd07ca1347c82306ad06'] }),
        })
        .meta({ description: 'Created deal id' }),
    ),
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
      z.object({
        processId: z
          .int()
          .meta({ description: 'The ID of the import process', examples: [50] })
          .exactOptional(),
      }),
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
      z.object({
        id: z.string(),
        linkCompanyIds: z
          .array(z.string())
          .meta({
            description: 'Company ids to be linked with deal',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        linkContactIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Contact ids for contacts to be linked with deal',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        unlinkCompanyIds: z
          .array(z.string())
          .meta({
            description: 'Company ids to be unlinked from deal',
            examples: [
              ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
            ],
          })
          .exactOptional(),
        unlinkContactIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Contact ids for contacts to be unlinked from deal',
            examples: [[4, 5, 6]],
          })
          .exactOptional(),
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
    .input(z.object({ id: z.string() }))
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
    .input(z.object({ id: z.string() })),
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
      z.object({
        id: z.string(),
        attributes: z
          .object({})
          .meta({
            description:
              'Attributes for deal update To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you wish to update the pipeline of a deal you need to provide the `pipeline` and the `deal_stage` Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
            examples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }],
          })
          .exactOptional(),
        linkedCompaniesIds: z
          .array(z.string())
          .meta({
            description:
              'Warning - Using PATCH on linkedCompaniesIds replaces the list of linked companies. Omitted IDs will be removed.',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        linkedContactsIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description:
              'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of deal', examples: ['Deal: Connect with client'] })
          .exactOptional(),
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
      z.object({
        entity: z.enum(['companies', 'deals', 'contacts']).exactOptional(),
        entityIds: z.string().exactOptional(),
        dateFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        dateTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).default(50n).exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
      }),
    )
    .output(z.array(FileDataSchema).meta({ description: 'List of files' })),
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
    .input(z.object({ id: z.string() }))
    .output(
      z
        .object({
          fileUrl: z
            .string()
            .meta({
              description: 'A unique link to download the requested file.',
              examples: ['https://storage.googleapis.com/brevo-app-crm.......-sample.pdf'],
            })
            .exactOptional(),
        })
        .meta({ description: 'Downloadable file link' }),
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
    .input(z.object({ id: z.string() })),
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
    .input(z.object({ id: z.string() }))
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
      z.object({
        entity: z.enum(['companies', 'deals', 'contacts']).exactOptional(),
        entityIds: z.string().exactOptional(),
        dateFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        dateTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).default(50n).exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
      }),
    )
    .output(z.array(NoteSchema).meta({ description: 'List of notes' })),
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
    .output(
      z
        .object({
          id: z
            .string()
            .meta({ description: 'Unique note Id', examples: ['61a5cd07ca1347c82306ad09'] })
            .exactOptional(),
        })
        .meta({ description: 'Created Note ID' }),
    ),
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
    .input(z.object({ id: z.string() }))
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
    .input(z.object({ id: z.string() })),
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
      z.object({
        id: z.string(),
        companyIds: z
          .array(z.string())
          .meta({
            description: 'Company Ids linked to a note',
            examples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']],
          })
          .exactOptional(),
        contactIds: z
          .array(z.int())
          .meta({ description: 'Contact Ids linked to a note', examples: [[247, 1, 2]] })
          .exactOptional(),
        dealIds: z
          .array(z.string())
          .meta({
            description: 'Deal Ids linked to a note',
            examples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']],
          })
          .exactOptional(),
        text: z
          .string()
          .min(1)
          .max(10000)
          .meta({
            description:
              'Content of the note. Supports HTML for rich text formatting. Supported tags include: `<p>` (paragraph), `<b>` / `<strong>` (bold), `<i>` / `<em>` (italic), `<u>` (underline), `<br>` (line break), `<a href="...">` (labelled hyperlink). Example labelled link: `<a href="https://example.com">Link text</a>`.',
            examples: [
              '<p>Meeting notes: <b>Action item</b> - visit <a href="https://www.brevo.com/">Brevo</a> for details.</p>',
            ],
          }),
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
    .input(z.object({ pipelineID: z.string() }))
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
      z.object({
        'filter[type]': z.string().exactOptional(),
        'filter[status]': z.enum(['done', 'undone']).exactOptional(),
        'filter[date]': z.enum(['overdue', 'today', 'tomorrow', 'week', 'range']).exactOptional(),
        'filter[assignTo]': z.string().exactOptional(),
        'filter[contacts]': z.string().exactOptional(),
        'filter[deals]': z.string().exactOptional(),
        'filter[companies]': z.string().exactOptional(),
        dateFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        dateTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).default(50n).exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          items: z.array(TaskSchema).meta({ description: 'List of tasks' }).exactOptional(),
        })
        .meta({ description: 'List of tasks' }),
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
      z.object({
        assignToId: z
          .string()
          .meta({
            description: 'To assign a task to a user you can use either the account email or ID.',
            examples: ['5faab4b7f195bb3c4c31e62a'],
          })
          .exactOptional(),
        companiesIds: z
          .array(z.string())
          .meta({
            description: 'Companies ids for companies a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        contactsIds: z
          .array(z.int())
          .meta({
            description: 'Contact ids for contacts linked to this task',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Task due date and time', examples: ['2021-11-01T17:44:54.668Z'] }),
        dealsIds: z
          .array(z.string())
          .meta({
            description: 'Deal ids for deals a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        done: z
          .boolean()
          .meta({ description: 'Task marked as done', examples: [false] })
          .exactOptional(),
        duration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({
            description: 'Duration of task in milliseconds [1 minute = 60000 ms]',
            examples: [600000],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of task', examples: ['Task: Connect with client'] }),
        notes: z
          .string()
          .meta({
            description: 'Notes added to a task',
            examples: ['In communication with client for resolution of queries.'],
          })
          .exactOptional(),
        reminder: TaskReminderSchema.exactOptional(),
        taskTypeId: z
          .string()
          .meta({
            description: 'Id for type of task e.g Call / Email / Meeting etc.',
            examples: ['61a5cd07ca1347c82306ad09'],
          }),
      }),
    )
    .output(
      z
        .object({
          id: z
            .string()
            .meta({ description: 'Unique task id', examples: ['61a5cd07ca1347c82306ad06'] }),
        })
        .meta({ description: 'Task Details' }),
    ),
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
    .input(z.object({ id: z.string() }))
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
    .input(z.object({ id: z.string() })),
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
      z.object({
        id: z.string(),
        assignToId: z
          .string()
          .meta({
            description: 'To assign a task to a user you can use either the account email or ID.',
            examples: ['5faab4b7f195bb3c4c31e62a'],
          })
          .exactOptional(),
        companiesIds: z
          .array(z.string())
          .meta({
            description: 'Companies ids for companies a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        contactsIds: z
          .array(z.int())
          .meta({
            description: 'Contact ids for contacts linked to this task',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Task date/time', examples: ['2021-11-01T17:44:54.668Z'] })
          .exactOptional(),
        dealsIds: z
          .array(z.string())
          .meta({
            description: 'Deal ids for deals a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        done: z
          .boolean()
          .meta({ description: 'Task marked as done', examples: [false] })
          .exactOptional(),
        duration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Duration of task in milliseconds [1 minute = 60000 ms]',
            examples: [600000],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of task', examples: ['Task: Connect with client'] })
          .exactOptional(),
        notes: z
          .string()
          .meta({
            description: 'Notes added to a task',
            examples: ['In communication with client for resolution of queries.'],
          })
          .exactOptional(),
        reminder: TaskReminderSchema.exactOptional(),
        taskTypeId: z
          .string()
          .meta({
            description: 'Id for type of task e.g Call / Email / Meeting etc.',
            examples: ['61a5cd07ca1347c82306ad09'],
          })
          .exactOptional(),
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
      z
        .array(
          z.object({
            id: z
              .string()
              .meta({ description: 'Id of task type', examples: ['61a88a2eb7a574180261234'] })
              .exactOptional(),
            title: z
              .string()
              .meta({ description: 'Title of task type', examples: ['Email'] })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of task types' }),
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
      z.xor([
        z.object({
          contactNumbers: z
            .array(
              z
                .string()
                .meta({
                  description: 'WhatsApp Number with country code. Example, 85264318721',
                  examples: [919876543210],
                }),
            )
            .meta({ description: 'List of phone numbers of the contacts' }),
          params: z
            .object({})
            .meta({
              description:
                'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}.',
              examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
            })
            .exactOptional(),
          senderNumber: z
            .string()
            .meta({
              description: 'WhatsApp Number with country code. Example, 85264318721',
              examples: [919876543210],
            }),
          templateId: z.int().meta({ description: 'ID of the template to send', examples: [123] }),
        }),
        z.object({
          contactNumbers: z
            .array(
              z
                .string()
                .meta({
                  description: 'WhatsApp Number with country code. Example, 85264318721',
                  examples: [919876543210],
                }),
            )
            .meta({ description: 'List of phone numbers of the contacts' }),
          senderNumber: z
            .string()
            .meta({
              description: 'WhatsApp Number with country code. Example, 85264318721',
              examples: [919876543210],
            }),
          text: z
            .string()
            .meta({
              description:
                'Text to be sent as message body (will be overridden if templateId is passed in the same request)',
              examples: ['Hi! There i am a message'],
            }),
        }),
      ]),
    )
    .output(
      z.object({
        messageId: z
          .uuidv4()
          .meta({
            description: 'messageId of sent message',
            examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
          }),
      }),
    ),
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(10000n)).default(2500n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        days: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        contactNumber: z.string().exactOptional(),
        event: z
          .enum(['sent', 'delivered', 'read', 'error', 'unsubscribe', 'reply', 'soft-bounce'])
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        events: z
          .array(
            z.object({
              body: z
                .string()
                .meta({
                  description:
                    'Text of the reply (will be there only in case of `reply` event with text)',
                  examples: ['Hi! I am a reply'],
                })
                .exactOptional(),
              contactNumber: z
                .string()
                .meta({
                  description: 'WhatsApp Number with country code. Example, 85264318721',
                  examples: [919876543210],
                }),
              date: z
                .string()
                .meta({
                  description: 'UTC date-time on which the event has been generated',
                  examples: ['2017-03-12T12:30:00Z'],
                }),
              event: z
                .enum(['sent', 'delivered', 'read', 'error', 'unsubscribe', 'reply', 'soft-bounce'])
                .meta({ description: 'Event which occurred', examples: ['delivered'] }),
              mediaUrl: z
                .url()
                .meta({
                  description:
                    'Url of the media reply (will be there only in case of `reply` event with media)',
                  examples: ['https://example.com/media.png'],
                })
                .exactOptional(),
              messageId: z
                .string()
                .meta({
                  description: 'Message ID which generated the event',
                  examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
                }),
              reason: z
                .string()
                .meta({
                  description:
                    'Reason for the event (will be there in case of `error` and `soft-bounce` events)',
                  examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
                })
                .exactOptional(),
              senderNumber: z
                .string()
                .meta({
                  description: 'WhatsApp Number with country code. Example, 85264318721',
                  examples: [919876543210],
                }),
            }),
          )
          .exactOptional(),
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
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        senders: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        contacts: z
          .array(
            z.object({
              blockedAt: z
                .string()
                .meta({
                  description: 'Date when the contact was blocked or unsubscribed on',
                  examples: ['2017-05-01T12:30:00Z'],
                }),
              email: z
                .email()
                .meta({
                  description: 'Email address of the blocked or unsubscribed contact',
                  examples: ['john.smith@example.com'],
                }),
              reason: z
                .object({
                  code: z
                    .enum([
                      'unsubscribedViaMA',
                      'unsubscribedViaEmail',
                      'adminBlocked',
                      'unsubscribedViaApi',
                      'hardBounce',
                      'contactFlaggedAsSpam',
                    ])
                    .meta({
                      description:
                        'Reason code for blocking / unsubscribing (This code is safe for comparison)',
                      examples: ['AdminBlocked'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description:
                        'Reason for blocking / unsubscribing (This string is not safe for comparison)',
                      examples: ['Admin blocked'],
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Reason for blocking / unsubscribing',
                  examples: ['Admin blocked'],
                }),
              senderEmail: z
                .email()
                .meta({
                  description: 'Sender email address of the blocked or unsubscribed contact',
                  examples: ['john.smith@example.com'],
                }),
            }),
          )
          .exactOptional(),
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Count of blocked or unsubscribed contact', examples: [1] })
          .exactOptional(),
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
    .input(z.object({ email: z.string() })),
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
      z.object({
        domains: z
          .array(
            z.string().meta({ description: 'name of blocked domain', examples: ['contact.com'] }),
          )
          .meta({ description: 'List of all blocked domains' }),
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
    .input(
      z.object({
        domain: z
          .string()
          .meta({ description: 'name of the domain to be blocked', examples: ['example.com'] }),
      }),
    ),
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
    .input(z.object({ domain: z.string() })),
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
      z.object({
        contactEmail: z
          .email()
          .meta({
            description: 'Target a specific email address',
            examples: ['alex76@example.com'],
          })
          .exactOptional(),
        endDate: z
          .string()
          .meta({
            description:
              'Ending date (YYYY-MM-DD) of the time period for deletion. The hardbounces until this date will be deleted. Must be greater than or equal to the startDate',
            examples: ['2017-01-31'],
          })
          .exactOptional(),
        startDate: z
          .string()
          .meta({
            description:
              'Starting date (YYYY-MM-DD) of the time period for deletion. The hardbounces occurred after this date will be deleted. Must be less than or equal to the endDate',
            examples: ['2016-12-31'],
          })
          .exactOptional(),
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
      z.object({
        attachment: z
          .array(
            z.object({
              content: z
                .string()
                .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
                .meta({ description: 'Base64-encoded attachment data', examples: ['b3JkZXIucGRm'] })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description: 'Attachment filename. Required when `content` is provided.\n',
                  examples: ['myAttachment.png'],
                })
                .exactOptional(),
              url: z
                .url()
                .meta({
                  description:
                    'Absolute URL of the attachment. Local file paths are not supported.\n',
                  examples: ['https://attachment.domain.com/myAttachmentFromUrl.jpg'],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Array of attachment objects. Each attachment must include either an absolute URL (no local file paths) or base64-encoded content, along with the attachment filename. The `name` field is required when `content` is provided. Supported file extensions: xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub, eps, odt, mp3, m4a, m4v, wma, ogg, flac, wav, aif, aifc, aiff, mp4, mov, avi, mkv, mpeg, mpg, wmv, pkpass, xlsm. When `templateId` is specified: if the template uses the New Template Language format, both `url` and `content` attachment types are supported; if the template uses the Old Template Language format, the `attachment` parameter is ignored.\n',
          })
          .exactOptional(),
        batchId: z
          .string()
          .meta({
            description:
              'UUIDv4 identifier for the scheduled batch of transactional emails. If omitted, a valid UUIDv4 batch identifier is automatically generated.',
            examples: ['5c6cfa04-eed9-42c2-8b5c-6d470d978e9d'],
          })
          .exactOptional(),
        bcc: z
          .array(
            z.object({
              contactPixelTrackingConsent: z
                .boolean()
                .meta({
                  description:
                    'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                  examples: [true],
                })
                .exactOptional(),
              email: z
                .email()
                .meta({
                  description: 'BCC recipient email address',
                  examples: ['helen9766@example.com'],
                }),
              name: z
                .string()
                .meta({
                  description:
                    'Display name of the BCC recipient. Maximum length is 70 characters.\n',
                  examples: ['Helen'],
                })
                .exactOptional(),
              removeTrackingPixel: z
                .boolean()
                .meta({
                  description:
                    'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                  examples: [false],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
          })
          .exactOptional(),
        cc: z
          .array(
            z.object({
              contactPixelTrackingConsent: z
                .boolean()
                .meta({
                  description:
                    'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                  examples: [true],
                })
                .exactOptional(),
              email: z
                .email()
                .meta({
                  description: 'CC recipient email address',
                  examples: ['ann6533@example.com'],
                }),
              name: z
                .string()
                .meta({
                  description:
                    'Display name of the CC recipient. Maximum length is 70 characters.\n',
                  examples: ['Ann'],
                })
                .exactOptional(),
              removeTrackingPixel: z
                .boolean()
                .meta({
                  description:
                    'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                  examples: [false],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
          })
          .exactOptional(),
        headers: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Custom email headers (non-standard headers) to include in the email. The `sender.ip` header can be set to specify the IP address used for sending transactional emails (dedicated IP users only). Header names must use Title-Case-Format (words separated by hyphens with the first letter of each word capitalized). Headers not in this format are automatically converted. Standard email headers are not supported. Example: `{"sender.ip":"1.2.3.4", "X-Mailin-custom":"some_custom_value", "IdempotencyKey":"abc-123"}`\n',
            examples: [
              {
                'X-Mailin-custom': 'some_custom_header',
                idempotencyKey: 'abc-123',
                'sender.ip': '1.2.3.4',
              },
            ],
          })
          .exactOptional(),
        htmlContent: z
          .string()
          .meta({
            description:
              'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
            examples: [
              '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
            ],
          })
          .exactOptional(),
        messageVersions: z
          .array(
            z.object({
              bcc: z
                .array(
                  z.object({
                    contactPixelTrackingConsent: z
                      .boolean()
                      .meta({
                        description:
                          'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                        examples: [true],
                      })
                      .exactOptional(),
                    email: z
                      .email()
                      .meta({
                        description: 'BCC recipient email address',
                        examples: ['helen9766@example.com'],
                      }),
                    name: z
                      .string()
                      .meta({
                        description:
                          'Display name of the BCC recipient. Maximum length is 70 characters.\n',
                        examples: ['Helen'],
                      })
                      .exactOptional(),
                    removeTrackingPixel: z
                      .boolean()
                      .meta({
                        description:
                          'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                        examples: [false],
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
                })
                .exactOptional(),
              cc: z
                .array(
                  z.object({
                    contactPixelTrackingConsent: z
                      .boolean()
                      .meta({
                        description:
                          'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                        examples: [true],
                      })
                      .exactOptional(),
                    email: z
                      .email()
                      .meta({
                        description: 'CC recipient email address',
                        examples: ['ann6533@example.com'],
                      }),
                    name: z
                      .string()
                      .meta({
                        description:
                          'Display name of the CC recipient. Maximum length is 70 characters.\n',
                        examples: ['Ann'],
                      })
                      .exactOptional(),
                    removeTrackingPixel: z
                      .boolean()
                      .meta({
                        description:
                          'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                        examples: [false],
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
                })
                .exactOptional(),
              htmlContent: z
                .string()
                .meta({
                  description:
                    'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
                  examples: [
                    '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
                  ],
                })
                .exactOptional(),
              params: z
                .record(z.string(), z.any())
                .meta({
                  description:
                    'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
                  examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
                })
                .exactOptional(),
              replyTo: z
                .object({
                  email: z
                    .email()
                    .meta({
                      description: 'Email address in reply to',
                      examples: ['ann6533@example.com'],
                    }),
                  name: z
                    .string()
                    .meta({
                      description:
                        'Display name for the reply-to address. Maximum length is 70 characters.\n',
                      examples: ['Ann'],
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
                })
                .exactOptional(),
              subject: z
                .string()
                .meta({
                  description: 'Email subject line for this message version\n',
                  examples: ['Login Email confirmation'],
                })
                .exactOptional(),
              textContent: z
                .string()
                .meta({
                  description:
                    'Plain text body content of the email. Ignored when `templateId` is provided.\n',
                  examples: [
                    'Please confirm your email address by clicking on the link https://text.domain.com',
                  ],
                })
                .exactOptional(),
              to: z
                .array(
                  z.object({
                    contactPixelTrackingConsent: z
                      .boolean()
                      .meta({
                        description:
                          'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                        examples: [true],
                      })
                      .exactOptional(),
                    email: z
                      .email()
                      .meta({
                        description: 'Email address of the recipient',
                        examples: ['jimmy98@example.com'],
                      }),
                    name: z
                      .string()
                      .meta({
                        description:
                          'Display name of the recipient. Maximum length is 70 characters.\n',
                        examples: ['Jimmy'],
                      })
                      .exactOptional(),
                    removeTrackingPixel: z
                      .boolean()
                      .meta({
                        description:
                          'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                        examples: [false],
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    'Array of recipient objects. Each object contains an email address and an optional display name.\n',
                }),
            }),
          )
          .meta({
            description:
              'Array of message version objects for sending customized email variants. The `templateId` can be customized per version only if a global `templateId` is provided. The `htmlContent` and `textContent` can be customized per version only if at least one of these is present in the global parameters. Global parameters such as `to` (required), `bcc`, `cc`, `replyTo`, and `subject` can be customized per version. Maximum total recipients per API request is 2000. Maximum recipients per message version is 99. Individual `params` objects must not exceed 100 KB. Cumulative `params` across all versions must not exceed 1000 KB. See https://developers.brevo.com/docs/batch-send-transactional-emails for detailed usage instructions.\n',
          })
          .exactOptional(),
        params: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
            examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
          })
          .exactOptional(),
        replyTo: z
          .object({
            email: z
              .email()
              .meta({
                description: 'Email address in reply to',
                examples: ['ann6533@example.com'],
              }),
            name: z
              .string()
              .meta({
                description:
                  'Display name for the reply-to address. Maximum length is 70 characters.\n',
                examples: ['Ann'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
          })
          .exactOptional(),
        scheduledAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'UTC date-time when the email should be sent (format: YYYY-MM-DDTHH:mm:ss.SSSZ). Include timezone information in the date-time value. Scheduled emails may be delayed by up to 5 minutes.',
            examples: ['2022-04-05T12:30:00+02:00'],
          })
          .exactOptional(),
        sender: z
          .object({
            email: z
              .email()
              .meta({
                description: 'Sender email address. Required when `id` is not provided.',
                examples: ['no-reply@myshop.com'],
              })
              .exactOptional(),
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Sender identifier. Required when `email` is not provided. Use this field to select a sender with a specific IP pool (dedicated IP users only).',
                examples: [2],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'Display name of the sender. Maximum length is 70 characters. Only applicable when `email` is provided.\n',
                examples: ['Mary from MyShop'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Sender information. Required when `templateId` is not provided. Specify either an email address (with optional name) or a sender ID. The `name` field is ignored when `id` is provided.\n',
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({
            description: 'Email subject line. Required when `templateId` is not provided.\n',
            examples: ['Login Email confirmation'],
          })
          .exactOptional(),
        tags: z
          .array(z.string().meta({ examples: ['tag1'] }))
          .meta({ description: 'Array of tags for categorizing and filtering emails' })
          .exactOptional(),
        templateId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Template identifier', examples: [2] })
          .exactOptional(),
        textContent: z
          .string()
          .meta({
            description:
              'Plain text body content of the email. Ignored when `templateId` is provided.\n',
            examples: [
              'Please confirm your email address by clicking on the link https://text.domain.com',
            ],
          })
          .exactOptional(),
        to: z
          .array(
            z.object({
              contactPixelTrackingConsent: z
                .boolean()
                .meta({
                  description:
                    'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                  examples: [true],
                })
                .exactOptional(),
              email: z
                .email()
                .meta({
                  description: 'Email address of the recipient',
                  examples: ['jimmy98@example.com'],
                }),
              name: z
                .string()
                .meta({
                  description: 'Display name of the recipient. Maximum length is 70 characters.\n',
                  examples: ['Jimmy'],
                })
                .exactOptional(),
              removeTrackingPixel: z
                .boolean()
                .meta({
                  description:
                    'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                  examples: [false],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Array of recipient objects. Each object contains an email address and an optional display name. Required when `messageVersions` is not provided. Ignored when `messageVersions` is provided. Example: `[{"name":"Jimmy", "email":"jimmy@example.com"}, {"name":"Joe", "email":"joe@example.com"}]`\n',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        messageId: z
          .string()
          .meta({
            description: 'Message ID of the transactional email sent',
            examples: ['<201798300811.5787683@relay.domain.com>'],
          })
          .exactOptional(),
        messageIds: z
          .array(
            z
              .string()
              .meta({
                description: 'Message ID for each version of the transactional email sent',
                examples: [
                  [
                    '<201798300811.5787683@relay.domain.com>',
                    '<201798300811.5787683@relay.domain.com>',
                  ],
                ],
              }),
          )
          .exactOptional(),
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
    .input(z.object({ identifier: z.string() })),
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
      z.object({
        identifier: z.string(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        status: z.enum(['processed', 'inProgress', 'queued']).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(500n)).default(100n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          batches: z
            .array(
              z.object({
                createdAt: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Datetime on which the batch was scheduled' }),
                scheduledAt: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Datetime for which the batch was scheduled' }),
                status: z
                  .enum(['inProgress', 'queued', 'processed', 'error'])
                  .meta({ description: 'Current status of the scheduled batch' }),
              }),
            )
            .exactOptional(),
          count: z.int().meta({ description: 'Total number of batches' }).exactOptional(),
        }),
        z.object({
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Datetime on which the email was scheduled' }),
          scheduledAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Datetime for which the email was scheduled' }),
          status: z
            .enum(['inProgress', 'queued', 'processed', 'error'])
            .meta({ description: 'Current status of the scheduled email' }),
        }),
      ]),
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
      z.object({
        email: z.string().exactOptional(),
        templateId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        messageId: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(1000n)).default(500n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Total number of transactional emails available on your account according to the passed filter',
            examples: [5],
          })
          .exactOptional(),
        transactionalEmails: z
          .array(
            z.object({
              date: z
                .string()
                .meta({
                  description: 'Date on which transactional email was sent',
                  examples: ['2017-03-12T12:30:00Z'],
                }),
              email: z
                .email()
                .meta({
                  description: 'Email address to which transactional email has been sent',
                  examples: ['john.smith@example.com'],
                }),
              from: z
                .email()
                .meta({
                  description: 'Email address of the sender from which the email was sent',
                  examples: ['diana.doe@example.com'],
                })
                .exactOptional(),
              messageId: z
                .string()
                .meta({
                  description: 'Message Id of the sent email',
                  examples: ['<201798300811.5700093@relay.domain.com>'],
                }),
              subject: z
                .string()
                .meta({ description: 'Subject of the sent email', examples: ['Summer Camp'] }),
              tags: z
                .array(z.string().meta({ examples: ['tag1'] }))
                .meta({ description: 'Tags used for your email' })
                .exactOptional(),
              templateId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Id of the template', examples: [2] })
                .exactOptional(),
              uuid: z
                .string()
                .meta({
                  description: 'Unique id of the email sent to a particular contact',
                  examples: ['5a78c-209ok98262910-s99a341'],
                }),
            }),
          )
          .exactOptional(),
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
    .input(z.object({ uuid: z.string() }))
    .output(
      z.object({
        attachmentCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Count of the attachments that were sent in the email',
            examples: [2],
          })
          .exactOptional(),
        body: z
          .string()
          .meta({
            description: 'Actual content of the transactional email that has been sent',
            examples: [
              '<!DOCTYPE html> <html> <body> <h1>Greetings from the team</h1> <p>This is the actual html content sent</p> </body> </html>',
            ],
          })
          .exactOptional(),
        date: z
          .string()
          .meta({
            description: 'Date on which transactional email was sent',
            examples: ['2017-03-12T12:30:00Z'],
          }),
        email: z
          .email()
          .meta({
            description: 'Email address to which transactional email has been sent',
            examples: ['abc@example.com'],
          }),
        events: z
          .array(
            z.object({
              name: z
                .string()
                .meta({
                  description: 'Name of the event that occurred on the sent email',
                  examples: ['delivered'],
                }),
              time: z
                .string()
                .meta({
                  description: 'Time at which the event occurred',
                  examples: ['2017-03-12T12:30:00Z'],
                }),
            }),
          )
          .meta({ description: 'Series of events which occurred on the transactional email' }),
        subject: z
          .string()
          .meta({ description: 'Subject of the sent email', examples: ['Summer Camp'] }),
        templateId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the template', examples: [2] })
          .exactOptional(),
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
      z.object({
        identifier: z.string(),
        from_date: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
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
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        days: z.coerce.bigint().pipe(z.int64().max(90n)).exactOptional(),
        tag: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        blocked: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Number of blocked contact emails for the timeframe',
            examples: [2],
          })
          .exactOptional(),
        clicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of clicks for the timeframe', examples: [12] })
          .exactOptional(),
        delivered: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of delivered emails for the timeframe', examples: [249] })
          .exactOptional(),
        hardBounces: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of hardbounces for the timeframe', examples: [1] })
          .exactOptional(),
        invalid: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of invalid emails for the timeframe', examples: [0] })
          .exactOptional(),
        opens: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of openings for the timeframe', examples: [47] })
          .exactOptional(),
        range: z
          .string()
          .meta({ description: 'Time frame of the report', examples: ['2016-09-08|2017-04-06'] })
          .exactOptional(),
        requests: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of requests for the timeframe', examples: [263] })
          .exactOptional(),
        softBounces: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of softbounces for the timeframe', examples: [4] })
          .exactOptional(),
        spamReports: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Number of complaint (spam report) for the timeframe',
            examples: [0],
          })
          .exactOptional(),
        uniqueClicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of unique clicks for the timeframe', examples: [8] })
          .exactOptional(),
        uniqueOpens: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of unique openings for the timeframe', examples: [37] })
          .exactOptional(),
        unsubscribed: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of unsubscribed emails for the timeframe', examples: [0] })
          .exactOptional(),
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).default(2500n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        days: z.coerce.bigint().pipe(z.int64().max(90n)).exactOptional(),
        email: z.email().exactOptional(),
        event: z
          .enum([
            'bounces',
            'hardBounces',
            'softBounces',
            'delivered',
            'spam',
            'requests',
            'opened',
            'clicks',
            'invalid',
            'deferred',
            'blocked',
            'unsubscribed',
            'error',
            'loadedByProxy',
          ])
          .exactOptional(),
        tags: z.string().exactOptional(),
        messageId: z.string().exactOptional(),
        templateId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        events: z
          .array(
            z.object({
              date: z
                .string()
                .meta({
                  description: 'UTC date-time on which the event has been generated',
                  examples: ['2017-03-12T12:30:00Z'],
                }),
              email: z
                .email()
                .meta({
                  description: 'Email address which generates the event',
                  examples: ['john.smith@example.com'],
                }),
              event: z
                .enum([
                  'bounces',
                  'hardBounces',
                  'softBounces',
                  'delivered',
                  'spam',
                  'requests',
                  'opened',
                  'clicks',
                  'invalid',
                  'deferred',
                  'blocked',
                  'unsubscribed',
                  'error',
                  'loadedByProxy',
                ])
                .meta({ description: 'Event which occurred', examples: ['delivered'] }),
              from: z
                .email()
                .meta({
                  description: 'Sender email from which the emails are sent',
                  examples: ['john@example.com'],
                })
                .exactOptional(),
              ip: z
                .string()
                .meta({
                  description:
                    'IP from which the user has opened the email or clicked on the link (only available if the event is opened or clicks)',
                  examples: ['165.87.3.15'],
                })
                .exactOptional(),
              link: z
                .string()
                .meta({
                  description:
                    'The link which is sent to the user (only available if the event is requests or opened or clicks)',
                  examples: ['https://www.someexamplelink.com'],
                })
                .exactOptional(),
              messageId: z
                .string()
                .meta({
                  description: 'Message ID which generated the event',
                  examples: ['<201798300811.5787683@relay.domain.com>'],
                }),
              reason: z
                .string()
                .meta({
                  description:
                    'Reason of bounce (only available if the event is hardbounce or softbounce)',
                  examples: ['Error connection timeout'],
                })
                .exactOptional(),
              subject: z
                .string()
                .meta({ description: 'Subject of the event', examples: ['Sib client test'] })
                .exactOptional(),
              tag: z
                .string()
                .meta({
                  description: 'Tag of the email which generated the event',
                  examples: ['OrderConfirmation'],
                })
                .exactOptional(),
              templateId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'ID of the template (only available if the email is template based)',
                  examples: [4],
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(30n)).default(10n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        days: z.coerce.bigint().pipe(z.int64().max(30n)).exactOptional(),
        tag: z.string().exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        reports: z
          .array(
            z.object({
              blocked: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of blocked emails for the date', examples: [0] }),
              clicks: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of clicks for the date', examples: [6] }),
              date: z.iso
                .date()
                .meta({ description: 'Date of the statistics', examples: ['2017-04-06'] }),
              delivered: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of delivered emails for the date', examples: [63] }),
              hardBounces: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of hardbounces for the date', examples: [1] }),
              invalid: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of invalid emails for the date', examples: [0] }),
              opens: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of openings for the date', examples: [58] }),
              requests: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of requests for the date', examples: [65] }),
              softBounces: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of softbounces for the date', examples: [1] }),
              spamReports: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'Number of complaints (spam reports) for the date',
                  examples: [0],
                }),
              uniqueClicks: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of unique clicks for the date', examples: [5] }),
              uniqueOpens: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of unique openings for the date', examples: [52] }),
              unsubscribed: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of unsubscribed emails for the date', examples: [0] }),
            }),
          )
          .exactOptional(),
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
    .input(z.union([z.any(), z.any()]))
    .output(
      z.object({
        fromEmail: z
          .string()
          .meta({ description: 'Sender email address', examples: ['nikon.doe@example.com'] })
          .exactOptional(),
        fromName: z
          .string()
          .meta({ description: 'Sender Name', examples: ['Nikon doe'] })
          .exactOptional(),
        html: z
          .string()
          .meta({
            description: 'Html content of the template',
            examples: [
              '<!DOCTYPE html><html><head><title>Preview html content</title></head><body><p>html content,feed_1_value, feed_2_value </p></body></html>',
            ],
          })
          .exactOptional(),
        previewText: z
          .string()
          .meta({ description: 'Preview text of the template', examples: ['Preview text'] })
          .exactOptional(),
        subject: z
          .string()
          .meta({ description: 'subject of the template', examples: ['Template preview subject'] })
          .exactOptional(),
        usedFeedNames: z
          .array(z.string().meta({ description: 'feeds alias used in the template' }))
          .meta({ examples: [['feed_1', 'feed_2']] })
          .exactOptional(),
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
      z.object({
        templateStatus: z.stringbool().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(1000n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        editorType: z.literal('richTextEditor').exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Count of transactional email templates', examples: [1] })
          .exactOptional(),
        templates: z.array(GetSmtpTemplateOverviewSchema).exactOptional(),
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
      z.object({
        attachmentUrl: z
          .url()
          .meta({
            description:
              "Absolute url of the attachment (**no local file**). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
            examples: ['https://attachment.domain.com'],
          })
          .exactOptional(),
        htmlContent: z
          .string()
          .meta({
            description:
              'Body of the message (HTML version). The field must have more than 10 characters. **REQUIRED if htmlUrl is empty**\n',
            examples: ['The order n°xxxxx has been confirmed. Thanks for your purchase'],
          })
          .exactOptional(),
        htmlUrl: z
          .url()
          .meta({
            description:
              'Url which contents the body of the email message. REQUIRED if htmlContent is empty',
            examples: ['https://html.domain.com'],
          })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({
            description:
              'Status of template. isActive = true means template is active and isActive = false means template is inactive',
            examples: [true],
          })
          .exactOptional(),
        replyTo: z
          .email()
          .meta({
            description: 'Email on which campaign recipients will be able to reply to',
            examples: ['support@myshop.com'],
          })
          .exactOptional(),
        sender: z
          .object({
            email: z
              .email()
              .meta({ description: 'Email of the sender', examples: ['contact@myshop.com'] })
              .exactOptional(),
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
                examples: [3],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description: 'Name of the sender. **If not passed, will be set to default**\n',
                examples: ['Mary from MyShop'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
          }),
        subject: z
          .string()
          .meta({
            description: 'Subject of the template',
            examples: ['Thanks for your purchase !'],
          }),
        tag: z
          .string()
          .meta({ description: 'Tag of the template', examples: ['OrderConfirmation'] })
          .exactOptional(),
        templateName: z
          .string()
          .meta({ description: 'Name of the template', examples: ['Order Confirmation - EN'] }),
        toField: z
          .string()
          .meta({
            description:
              'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
            examples: ['{FNAME} {LNAME}'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the object created', examples: [5] }),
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
    .input(z.object({ templateId: z.union([z.coerce.bigint().pipe(z.int64()), z.string()]) }))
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
      z.object({
        templateId: z.union([z.coerce.bigint().pipe(z.int64()), z.string()]),
        attachmentUrl: z
          .url()
          .meta({
            description:
              'Absolute url of the attachment (**no local file**). Extensions allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
            examples: ['https://attachment.domain.com'],
          })
          .exactOptional(),
        htmlContent: z
          .string()
          .meta({
            description:
              '**Required if htmlUrl is empty**. If the template is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that template. Body of the message (HTML must have more than 10 characters)\n',
            examples: ['The order n°xxxxx has been confirmed. Thanks for your purchase'],
          })
          .exactOptional(),
        htmlUrl: z
          .url()
          .meta({
            description:
              '**Required if htmlContent is empty**. URL to the body of the email (HTML)\n',
            examples: ['https://html.domain.com'],
          })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({
            description:
              'Status of the template. isActive = false means template is inactive, isActive = true means template is active',
            examples: [true],
          })
          .exactOptional(),
        replyTo: z
          .email()
          .meta({
            description: 'Email on which campaign recipients will be able to reply to',
            examples: ['support@myshop.com'],
          })
          .exactOptional(),
        sender: z
          .object({
            email: z
              .email()
              .meta({ description: 'Email of the sender', examples: ['contact@myshop.com'] })
              .exactOptional(),
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
                examples: [3],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Name of the sender', examples: ['Mary from MyShop'] })
              .exactOptional(),
          })
          .meta({
            description:
              'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({ description: 'Subject of the email', examples: ['Thanks for your purchase !'] })
          .exactOptional(),
        tag: z
          .string()
          .meta({ description: 'Tag of the template', examples: ['OrderConfirmation'] })
          .exactOptional(),
        templateName: z
          .string()
          .meta({ description: 'Name of the template', examples: ['Order Confirmation - EN'] })
          .exactOptional(),
        toField: z
          .string()
          .meta({
            description:
              'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
            examples: ['{FNAME} {LNAME}'],
          })
          .exactOptional(),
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
    .input(z.object({ templateId: z.coerce.bigint().pipe(z.int64()) })),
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
      z.object({
        templateId: z.coerce.bigint().pipe(z.int64()),
        emailTo: z
          .array(
            z
              .email()
              .meta({
                description: 'Email addres of the recipient',
                examples: ['helen.jurger@example.com'],
              }),
          )
          .meta({
            description:
              'List of the email addresses of the recipients whom you wish to send the test mail. _If left empty, the test mail will be sent to your entire test list. You can not send more than 50 test emails per day_.\n',
          })
          .exactOptional(),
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
      z.object({
        messageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1511882900176220] }),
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
      z.object({
        messageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1511882900176220] }),
        reference: z.string().meta({ examples: ['ab1cde2fgh3i4jklmno'] }),
        remainingCredits: z
          .float32()
          .meta({ description: 'Remaining SMS credits of the user', examples: [82.85] })
          .exactOptional(),
        smsCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: "Count of SMS's to send multiple text messages", examples: [2] })
          .exactOptional(),
        usedCredits: z
          .float32()
          .meta({ description: 'SMS credits used per text message', examples: [0.7] })
          .exactOptional(),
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
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        days: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        tag: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        accepted: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of accepted SMS for the timeframe', examples: [252] })
          .exactOptional(),
        blocked: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of blocked contact for the timeframe', examples: [2] })
          .exactOptional(),
        delivered: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of delivered SMS for the timeframe', examples: [249] })
          .exactOptional(),
        hardBounces: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of hardbounces for the timeframe', examples: [1] })
          .exactOptional(),
        range: z
          .string()
          .meta({ description: 'Time frame of the report', examples: ['2016-09-08|2017-04-06'] })
          .exactOptional(),
        rejected: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of rejected SMS for the timeframe', examples: [8] })
          .exactOptional(),
        replied: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of answered SMS for the timeframe', examples: [12] })
          .exactOptional(),
        requests: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of requests for the timeframe', examples: [263] })
          .exactOptional(),
        skipped: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of skipped SMS for the timeframe', examples: [1] })
          .exactOptional(),
        softBounces: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of softbounces for the timeframe', examples: [4] })
          .exactOptional(),
        unsubscribed: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of unsubscription for the timeframe', examples: [6] })
          .exactOptional(),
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        days: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        phoneNumber: z.string().exactOptional(),
        event: z
          .enum([
            'bounces',
            'hardBounces',
            'softBounces',
            'delivered',
            'sent',
            'accepted',
            'unsubscription',
            'replies',
            'blocked',
            'rejected',
            'skipped',
          ])
          .exactOptional(),
        tags: z.string().exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        events: z
          .array(
            z.object({
              date: z
                .string()
                .meta({
                  description: 'UTC date-time on which the event has been generated',
                  examples: ['2017-03-12T12:30:00Z'],
                })
                .exactOptional(),
              event: z
                .enum([
                  'bounces',
                  'hardBounces',
                  'softBounces',
                  'delivered',
                  'sent',
                  'accepted',
                  'unsubscription',
                  'replies',
                  'blocked',
                  'rejected',
                  'skipped',
                ])
                .meta({ description: 'Event which occurred', examples: ['accepted'] })
                .exactOptional(),
              messageId: z
                .string()
                .meta({
                  description: 'Message ID which generated the event',
                  examples: ['1472640582425378'],
                })
                .exactOptional(),
              phoneNumber: z
                .string()
                .meta({
                  description: 'Phone number which has generated the event',
                  examples: [189001094],
                })
                .exactOptional(),
              reason: z
                .string()
                .meta({
                  description:
                    'Reason of bounce (only available if the event is hardbounce or softbounce)',
                  examples: [
                    'Message is undeliverable due to an incorrect / invalid / blacklisted / permanently barred MSISDN for this operator',
                  ],
                })
                .exactOptional(),
              reply: z.string().exactOptional(),
              tag: z
                .string()
                .meta({
                  description: 'Tag of the SMS which generated the event',
                  examples: ['CabWaiting'],
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        days: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        tag: z.string().exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        reports: z
          .array(
            z.object({
              accepted: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of accepted SMS for the date', examples: [85] })
                .exactOptional(),
              blocked: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of blocked contact for the date', examples: [0] })
                .exactOptional(),
              date: z.iso
                .date()
                .meta({
                  description: 'Date for which statistics are retrieved',
                  examples: ['2017-03-17'],
                })
                .exactOptional(),
              delivered: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of delivered SMS for the date', examples: [85] })
                .exactOptional(),
              hardBounces: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of hardbounces for the date', examples: [1] })
                .exactOptional(),
              rejected: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of rejected SMS for the date', examples: [1] })
                .exactOptional(),
              replied: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of answered SMS for the date', examples: [2] })
                .exactOptional(),
              requests: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of requests for the date', examples: [87] })
                .exactOptional(),
              skipped: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of skipped SMS for the date', examples: [1] })
                .exactOptional(),
              softBounces: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of softbounces for the date', examples: [1] })
                .exactOptional(),
              unsubscribed: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of unsubscription for the date', examples: [1] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Count of transactional sms templates', examples: [1] })
          .exactOptional(),
        templates: z
          .array(
            z.object({
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'ID of the template', examples: [4] })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description: 'Name of the template',
                  examples: ['Order Confirmation - EN'],
                })
                .exactOptional(),
              short_url_enabled: z
                .boolean()
                .meta({ description: 'URL shortening is enabled', examples: [false] })
                .exactOptional(),
              message: z
                .string()
                .meta({
                  description: 'message content for the sms',
                  examples: ['Thanks for your order !'],
                })
                .exactOptional(),
              compliance: z
                .object({
                  compliance_toggle: z
                    .boolean()
                    .meta({ description: 'US compliance is enabled.', examples: [true] })
                    .exactOptional(),
                  organisation_prefix: z
                    .string()
                    .meta({
                      description:
                        'A recognizable prefix will ensure your audience knows who you are. Recommended by the U.S. carriers.',
                      examples: ['BREVO'],
                    })
                    .exactOptional(),
                  stop_keyword: z
                    .string()
                    .meta({
                      description:
                        'Instructions to unsubscribe from future communications. Must include STOP keyword.',
                      examples: ['STOP'],
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Manage US compliance' })
                .exactOptional(),
              encryption: z
                .boolean()
                .meta({ description: 'Enable Unicode encryption.' })
                .exactOptional(),
              unicode_sms: z
                .boolean()
                .meta({ description: 'Support unicode characters in the sms.', examples: [true] })
                .exactOptional(),
              media_file: z
                .string()
                .meta({ description: 'file name of the media.', examples: ['brv-logo.png'] })
                .exactOptional(),
              media_file_size: z
                .string()
                .meta({ description: 'file size in bytes.', examples: [39752] })
                .exactOptional(),
              media_url: z
                .string()
                .meta({
                  description: 'URL of the image.',
                  examples: [
                    'https://img-st2.mailinblue.com/1232/images/content_library/original/69282fe28f55fd22de6e0cf9.png',
                  ],
                })
                .exactOptional(),
              createdAt: z
                .string()
                .meta({
                  description: 'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                  examples: ['2025-05-01T12:30:00Z'],
                })
                .exactOptional(),
              updatedAt: z
                .string()
                .meta({
                  description: 'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                  examples: ['2025-05-01T12:30:00Z'],
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
}

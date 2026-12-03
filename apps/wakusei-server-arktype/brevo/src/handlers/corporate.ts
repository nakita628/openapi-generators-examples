import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetSsoTokenSchema } from '../components'

export const postCorporateGroup = os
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
  .output(type({ 'id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCorporateGroupUnlinkGroupIdSubAccounts = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCorporateGroupId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCorporateGroupId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCorporateGroupId = os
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCorporateGroups = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCorporateInvitedUsers = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCorporateIp = os
  .route({
    method: 'GET',
    path: '/corporate/ip',
    tags: ['Master account'],
    summary: 'List of all IPs',
    description:
      'This endpoint allows you to retrieve the list of active IPs on your Admin\naccount',
    successDescription: 'List of all IPs',
  })
  .output(type(type({ 'domain?': 'string', 'ip?': 'string', 'transactional?': 'boolean' })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCorporateMasterAccount = os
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
      'currencyCode?': type('string').describe('Currency code of the master account organization'),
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
              .describe('Quantity with overages provided in the plan (only\napplicable on ENTv2)'),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCorporateSsoToken = os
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
  .output(GetSsoTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCorporateSubAccount = os
  .route({
    method: 'GET',
    path: '/corporate/subAccount',
    tags: ['Master account'],
    summary: 'Get the list of all the sub-accounts of the master account.',
    description: 'This endpoint will provide the list all the sub-accounts of the master\naccount.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCorporateSubAccount = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCorporateSubAccountIpAssociate = os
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
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCorporateSubAccountIpDissociate = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCorporateSubAccountKey = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCorporateSubAccountSsoToken = os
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
  .output(GetSsoTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCorporateSubAccountId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCorporateSubAccountId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCorporateSubAccountIdApplicationsToggle = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCorporateSubAccountIdPlan = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCorporateSubAccountsPlan = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCorporateUserInvitationSend = os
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
  .output(type({ 'id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCorporateUserInvitationActionEmail = os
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
  .output(type({ 'message?': type('string').describe('Action success message') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCorporateUserRevokeEmail = os
  .route({
    method: 'DELETE',
    path: '/corporate/user/revoke/{email}',
    tags: ['Master account'],
    summary: 'Revoke an admin user',
    description: 'This endpoint allows to revoke/remove an invited member of your Admin\naccount',
    successStatus: 204,
    successDescription: 'User revoked',
  })
  .input(type({ email: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCorporateUserEmailPermissions = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCorporateUserEmailPermissions = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

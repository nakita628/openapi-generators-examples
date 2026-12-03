import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BillingAddressSchema,
  ClientProjectStatsSchema,
  CreditCardSchema,
  DocumentListSchema,
  EarningsSchema,
  ListOrderTypeSchema,
  OperationStatusSchema,
  PaymentInfoSchema,
  PermissionListSchema,
  PopularLanguagePairsSchema,
  ProjectListSchema,
  ResponsivityListSchema,
  StatsSchema,
  UserGroupListSchema,
  UserSchema,
} from '../components'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['Static'],
    summary: 'Available endpoints',
    description: 'The root endpoint will provide you with an OpenAPI definition of MotaWord API.\n',
    successDescription: 'YAML representation of our OpenAPI definition.',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserId = os
  .route({
    method: 'GET',
    path: '/{userId}',
    tags: ['User'],
    summary: 'Get user information, including client or vendor specific info.',
    successDescription: 'User summary',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserId = os
  .route({ method: 'POST', path: '/{userId}', tags: ['User'], successDescription: 'User info' })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserIdApprove = os
  .route({
    method: 'POST',
    path: '/{userId}/approve',
    tags: ['User'],
    successDescription:
      'Vendor application of this user is approved. User is ready to work with us.',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserIdDeleteAccount = os
  .route({
    method: 'DELETE',
    path: '/{userId}/delete-account',
    tags: ['User'],
    summary: 'Delete requester account',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserIdDocuments = os
  .route({
    method: 'GET',
    path: '/{userId}/documents',
    tags: ['Document'],
    summary: 'Get a list of your documents',
    description: 'Get a list of your documents',
    successDescription: 'Document list',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search?': type('string'),
      'type_filter?': type(
        "'ALL' | 'TEXT_DOCUMENTS' | 'PRESENTATIONS' | 'SPREADSHEETS' | 'PDFS' | 'IMAGES' | 'SUBTITLES' | 'DESIGNS' | 'LOCALIZATION' | 'WEB' | 'STYLE_GUIDES' | 'GLOSSARIES'",
      ),
      'language_code?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'order_by?': type("'id' | 'updated_at' | 'created_at' | 'name'"),
      'order_type?': ListOrderTypeSchema,
    }),
  )
  .output(DocumentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserIdDowngradeProofreader = os
  .route({
    method: 'POST',
    path: '/{userId}/downgrade-proofreader',
    tags: ['User'],
    successDescription: 'Successful operation',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserIdEarnings = os
  .route({
    method: 'GET',
    path: '/{userId}/earnings',
    tags: ['User'],
    summary:
      'Returns your vendor earnings. Includes real-time earnings from ongoing projects, and fixed earnings from completed projects. Also includes total earnings and string edits.',
    successDescription: 'Earnings for vendors',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(EarningsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserIdFreezeAccount = os
  .route({
    method: 'POST',
    path: '/{userId}/freeze-account',
    tags: ['User'],
    summary: 'Freeze requester account for project notifications',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserIdMakeProofreader = os
  .route({
    method: 'POST',
    path: '/{userId}/make-proofreader',
    tags: ['User'],
    successDescription: 'Successful operation',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserIdNotificationsSubscribe = os
  .route({
    method: 'POST',
    path: '/{userId}/notifications/subscribe',
    tags: ['User'],
    successDescription: 'Saved notification subscription information',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'device?': type(
        "'iOS' | 'Android' | 'Chrome' | 'Firefox' | 'Safari' | 'Edge' | 'Amazon' | 'WindowsPhone' | 'Windows' | 'MacOS'",
      ),
      'endpoint?': type('string').describe('OneSignal calls this "player ID".'),
      'type?': type("'OneSignal'"),
    }),
  )
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserIdNotificationsUnsubscribe = os
  .route({
    method: 'POST',
    path: '/{userId}/notifications/unsubscribe',
    tags: ['User'],
    successDescription: 'Deleted notification subscription information',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'device?': type(
        "'iOS' | 'Android' | 'Chrome' | 'Firefox' | 'Safari' | 'Edge' | 'Amazon' | 'WindowsPhone' | 'Windows' | 'MacOS'",
      ),
      'endpoint?': type('string').describe('OneSignal calls this "player ID".'),
      'type?': type("'OneSignal'"),
    }),
  )
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserIdPayment = os
  .route({
    method: 'GET',
    path: '/{userId}/payment',
    tags: ['User'],
    summary: "View user's payment and billing info",
    description:
      'Returns billing and saved credit card information for user, and their corporate account if present & allowed.',
    successDescription:
      'Returns billing and saved card information for user, and their corporate if present.',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(PaymentInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserIdPayment = os
  .route({
    method: 'POST',
    path: '/{userId}/payment',
    tags: ['User'],
    summary: 'Update user payment info',
    description: "Update user's billing and saved credit card information",
    successDescription: 'Successful operation',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'billing?': BillingAddressSchema,
      'card?': CreditCardSchema,
      'cards?': type(CreditCardSchema).array(),
      'corporate?': type({
        'allow_api_invoicing?': 'boolean',
        'allow_payment_code?': 'boolean',
        'auto_charge?': 'boolean',
        'billing?': BillingAddressSchema,
        'card?': CreditCardSchema,
        'contact_email_address?': 'string',
        'payment_code?': 'string',
      }),
      'shared_card?': CreditCardSchema,
    }),
  )
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserIdPermissions = os
  .route({
    method: 'GET',
    path: '/{userId}/permissions',
    tags: ['User'],
    summary: 'Returns a list of permissions that this user is authorized for.',
    successDescription: 'List of permission strings',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(PermissionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserIdProfilePicture = os
  .route({
    method: 'POST',
    path: '/{userId}/profile-picture',
    tags: ['User'],
    successDescription: 'Successful operation',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      profile_picture: type('File').describe(
        'Profile picture file contents. Accepted extensions are png, jpg.',
      ),
    }),
  )
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserIdProjectsVendor = os
  .route({
    method: 'GET',
    path: '/{userId}/projects/vendor',
    tags: ['Project'],
    summary: 'Get a list of user/vendor projects',
    description: 'Get a list of user/vendor projects',
    successDescription: 'Vendor project list',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'joined?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'completed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ProjectListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserIdReject = os
  .route({
    method: 'POST',
    path: '/{userId}/reject',
    tags: ['User'],
    successDescription: 'Vendor application of this user is rejected.',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserIdResendEmailConfirmation = os
  .route({
    method: 'POST',
    path: '/{userId}/resend-email-confirmation',
    tags: ['User'],
    summary: 'Sends email confirmation email for a user',
    successDescription: 'confirmation email has been sent',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type(OperationStatusSchema).and(type({ 'status?': "'success'" })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserIdResponsivity = os
  .route({
    method: 'GET',
    path: '/{userId}/responsivity',
    tags: ['User'],
    summary: "Returns a user's vendor responsivity stats",
    successDescription: 'Vendor responsivity stats',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'period?': type("'monthly' | 'weekly'"),
    }),
  )
  .output(ResponsivityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserIdStats = os
  .route({
    method: 'GET',
    path: '/{userId}/stats',
    tags: ['User'],
    summary:
      'Returns a user\'s client and vendor statistics. This used to be called "summary" (\\@deprecated).',
    successDescription: 'User stats for client and vendors',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(StatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserIdStatsPopularPairs = os
  .route({
    method: 'GET',
    path: '/{userId}/stats/popular-pairs',
    tags: ['User'],
    summary: 'Returns the language pairs that the user has ordered most.',
    successDescription: "User's most ordered language pairs",
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(PopularLanguagePairsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserIdStatsProjects = os
  .route({
    method: 'GET',
    path: '/{userId}/stats/projects',
    tags: ['User'],
    summary: "Returns a user's project statistics.",
    successDescription: 'User stats for client and vendors',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ClientProjectStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserIdSuspend = os
  .route({
    method: 'POST',
    path: '/{userId}/suspend',
    tags: ['User'],
    successDescription: 'Suspended user account.',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'reason?': type('string').describe('Suspension reason for vendor'),
    }),
  )
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserIdUnfreezeAccount = os
  .route({
    method: 'POST',
    path: '/{userId}/unfreeze-account',
    tags: ['User'],
    summary: 'Unfreeze requester account for project notifications',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserIdUserGroups = os
  .route({
    method: 'GET',
    path: '/{userId}/user-groups',
    tags: ['User'],
    summary: 'Returns a list of user groups that this user belongs to.',
    successDescription: 'List of user groups',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(UserGroupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserIdUserGroups = os
  .route({
    method: 'POST',
    path: '/{userId}/user-groups',
    tags: ['User'],
    successDescription: 'List of user groups',
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'allow_hash_in_url?': type('boolean').describe(
        'When true, hash params are included in filenames. When false, params are ignored.',
      ),
      'allow_query_in_url?': type('boolean').describe(
        'When true, query params are included in filenames. When false, params are ignored.',
      ),
      'auto_detect_source_language?': type('boolean').describe(
        'When true, we will ignore the source language of your project and try to automatically detect the source language of the given content. This is especially useful in environments with unpredictable source contents, such as a chat environment.',
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      ),
      'elements?': type('string').describe('Continuous project exclusive elements and rules'),
      'follow_user?': type('boolean').describe(
        'Specify whether we should follow the user around in your website and automatically translate pages.',
      ),
      'force_cache_refresh_interval?': type('boolean').describe(
        'Determines whether to force-refresh local browser cache of your translations in certain period of times, no matter if there is a new activity in the project.',
      ),
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'language_mappings?': type('string').describe('Continuous project language mappings'),
      'live?': type('boolean').describe(
        'Whether ActiveJS should be considered live in an embedded site. Use `false` if you are still testing Active. Go to your Active dashboard and follow links to your website to actually test Active.',
      ),
      'modify_links?': type('boolean').describe(
        'We can automatically localize the same-domain URLs in your page. The way we localize the URL depends on urlMode configuration. We can either add/update the locale query parameter, or add/update the path of the URL.',
      ),
      'name?': type('string'),
      'optimize_per_page?': type('boolean').describe(
        'When true, Active ecosystem will optimize the script and data flows per page, rather than per project. This decreases the bandwidth usage per script, but makes translation publishing more complex and script serving per-page.',
      ),
      'pages?': type('string').describe('Continuous project page rules'),
      'path_regex?': type('string').describe('Custom regex for path-type URL mode.'),
      'position?': type('string').describe('Options are "bottom-left", "bottom-right", "in-place"'),
      'query_name?': type('string').describe(
        "Query parameter name to be used with query-type URL mode. Default is 'locale'.",
      ),
      'reboot_on_url_change?': type('boolean').describe(
        'When true, Active ecosystem reboots itself when url changes.',
      ),
      'restricted_domains?': type('string').describe(
        "JSON string for a list of domains that this widget's API interactions are limited to.",
      ),
      'sections?': type('string').describe('Continuous project section rules'),
      'test_mode?': type('boolean').describe(
        'Is the Active Widget in test mode? This changes a couple behaviors in the widget to make it easier for you to test and develop your Active integration.',
      ),
      'theme?': type('string').describe('\\"light\\", \\"dark\\" OR custom JSON.'),
      'token?': type('string').describe(
        'Token that you should use when you are using this widget on your website.',
      ),
      'url_change_mode?': type('string').describe(
        "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can do this by actually redirecting the user to the new page, or by simply changing the URL in the address bar via browser's History API. When NULL, we won't apply any URL changes.",
      ),
      'url_mode?': type('string').describe(
        "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can either change the path of the URL to prefix it with the locale code, or we can add a query parameter to the URL. We also use this mode to detect the locale for the current page when a user directly loads a page. When NULL, locale detection from URL will be disabled (even then, if the user has selected a locale manually, and followUser is enabled, we will still automatically translate the page in user's locale.",
      ),
      'use_cache?': type('boolean').describe(
        'Should we make use of local browser cache for your visitors? We will refresh the cache when Active JS detects new activity in your project.',
      ),
      'use_dummy_translations?': type('boolean').describe(
        'When enabled, we will translate your website with dummy content, rather than actually using MT/TM.',
      ),
      'variables?': type('string').describe('Continuous project variable definitions'),
    }),
  )
  .output(UserGroupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

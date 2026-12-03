import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserId = os
  .route({
    method: 'GET',
    path: '/{userId}',
    tags: ['User'],
    summary: 'Get user information, including client or vendor specific info.',
    successDescription: 'User summary',
  })
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserId = os
  .route({ method: 'POST', path: '/{userId}', tags: ['User'], successDescription: 'User info' })
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      userId: z.coerce.bigint().pipe(z.int64()),
      recent: z.stringbool().exactOptional(),
      search: z.string().exactOptional(),
      type_filter: z
        .enum([
          'ALL',
          'TEXT_DOCUMENTS',
          'PRESENTATIONS',
          'SPREADSHEETS',
          'PDFS',
          'IMAGES',
          'SUBTITLES',
          'DESIGNS',
          'LOCALIZATION',
          'WEB',
          'STYLE_GUIDES',
          'GLOSSARIES',
        ])
        .default('ALL')
        .exactOptional(),
      language_code: z.string().exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      order_by: z
        .enum(['id', 'updated_at', 'created_at', 'name'])
        .default('updated_at')
        .exactOptional(),
      order_type: ListOrderTypeSchema.default('desc').exactOptional(),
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
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserIdMakeProofreader = os
  .route({
    method: 'POST',
    path: '/{userId}/make-proofreader',
    tags: ['User'],
    successDescription: 'Successful operation',
  })
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      userId: z.coerce.bigint().pipe(z.int64()),
      device: z
        .enum([
          'iOS',
          'Android',
          'Chrome',
          'Firefox',
          'Safari',
          'Edge',
          'Amazon',
          'WindowsPhone',
          'Windows',
          'MacOS',
        ])
        .exactOptional(),
      endpoint: z
        .string()
        .meta({ description: 'OneSignal calls this "player ID".' })
        .exactOptional(),
      type: z.literal('OneSignal').default('OneSignal').exactOptional(),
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
    z.object({
      userId: z.coerce.bigint().pipe(z.int64()),
      device: z
        .enum([
          'iOS',
          'Android',
          'Chrome',
          'Firefox',
          'Safari',
          'Edge',
          'Amazon',
          'WindowsPhone',
          'Windows',
          'MacOS',
        ])
        .exactOptional(),
      endpoint: z
        .string()
        .meta({ description: 'OneSignal calls this "player ID".' })
        .exactOptional(),
      type: z.literal('OneSignal').default('OneSignal').exactOptional(),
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
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      userId: z.coerce.bigint().pipe(z.int64()),
      billing: BillingAddressSchema.exactOptional(),
      card: CreditCardSchema.exactOptional(),
      cards: z.array(CreditCardSchema).exactOptional(),
      corporate: z
        .object({
          allow_api_invoicing: z.boolean().exactOptional(),
          allow_payment_code: z.boolean().exactOptional(),
          auto_charge: z.boolean().exactOptional(),
          billing: BillingAddressSchema.exactOptional(),
          card: CreditCardSchema.exactOptional(),
          contact_email_address: z.string().exactOptional(),
          payment_code: z.string().exactOptional(),
        })
        .exactOptional(),
      shared_card: CreditCardSchema.exactOptional(),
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
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      userId: z.coerce.bigint().pipe(z.int64()),
      profile_picture: z
        .file()
        .meta({ description: 'Profile picture file contents. Accepted extensions are png, jpg.' }),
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
    z.object({
      userId: z.coerce.bigint().pipe(z.int64()),
      joined: z.stringbool().exactOptional(),
      completed: z.stringbool().exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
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
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.intersection(
      OperationStatusSchema,
      z.object({ status: z.literal('success').default('success').exactOptional() }),
    ),
  )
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
    z.object({
      userId: z.coerce.bigint().pipe(z.int64()),
      period: z.enum(['monthly', 'weekly']).default('monthly').exactOptional(),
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
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      userId: z.coerce.bigint().pipe(z.int64()),
      reason: z.string().meta({ description: 'Suspension reason for vendor' }).exactOptional(),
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
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      userId: z.coerce.bigint().pipe(z.int64()),
      allow_hash_in_url: z
        .boolean()
        .meta({
          description:
            'When true, hash params are included in filenames. When false, params are ignored.',
        })
        .exactOptional(),
      allow_query_in_url: z
        .boolean()
        .meta({
          description:
            'When true, query params are included in filenames. When false, params are ignored.',
        })
        .exactOptional(),
      auto_detect_source_language: z
        .boolean()
        .meta({
          description:
            'When true, we will ignore the source language of your project and try to automatically detect the source language of the given content. This is especially useful in environments with unpredictable source contents, such as a chat environment.',
        })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        })
        .exactOptional(),
      elements: z
        .string()
        .meta({ description: 'Continuous project exclusive elements and rules' })
        .exactOptional(),
      follow_user: z
        .boolean()
        .meta({
          description:
            'Specify whether we should follow the user around in your website and automatically translate pages.',
        })
        .exactOptional(),
      force_cache_refresh_interval: z
        .boolean()
        .meta({
          description:
            'Determines whether to force-refresh local browser cache of your translations in certain period of times, no matter if there is a new activity in the project.',
        })
        .exactOptional(),
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      language_mappings: z
        .string()
        .meta({ description: 'Continuous project language mappings' })
        .exactOptional(),
      live: z
        .boolean()
        .meta({
          description:
            'Whether ActiveJS should be considered live in an embedded site. Use `false` if you are still testing Active. Go to your Active dashboard and follow links to your website to actually test Active.',
        })
        .exactOptional(),
      modify_links: z
        .boolean()
        .meta({
          description:
            'We can automatically localize the same-domain URLs in your page. The way we localize the URL depends on urlMode configuration. We can either add/update the locale query parameter, or add/update the path of the URL.',
        })
        .exactOptional(),
      name: z.string().exactOptional(),
      optimize_per_page: z
        .boolean()
        .meta({
          description:
            'When true, Active ecosystem will optimize the script and data flows per page, rather than per project. This decreases the bandwidth usage per script, but makes translation publishing more complex and script serving per-page.',
        })
        .exactOptional(),
      pages: z.string().meta({ description: 'Continuous project page rules' }).exactOptional(),
      path_regex: z
        .string()
        .meta({ description: 'Custom regex for path-type URL mode.' })
        .exactOptional(),
      position: z
        .string()
        .meta({ description: 'Options are "bottom-left", "bottom-right", "in-place"' })
        .exactOptional(),
      query_name: z
        .string()
        .default('locale')
        .meta({
          description:
            "Query parameter name to be used with query-type URL mode. Default is 'locale'.",
        })
        .exactOptional(),
      reboot_on_url_change: z
        .boolean()
        .meta({ description: 'When true, Active ecosystem reboots itself when url changes.' })
        .exactOptional(),
      restricted_domains: z
        .string()
        .meta({
          description:
            "JSON string for a list of domains that this widget's API interactions are limited to.",
        })
        .exactOptional(),
      sections: z
        .string()
        .meta({ description: 'Continuous project section rules' })
        .exactOptional(),
      test_mode: z
        .boolean()
        .meta({
          description:
            'Is the Active Widget in test mode? This changes a couple behaviors in the widget to make it easier for you to test and develop your Active integration.',
        })
        .exactOptional(),
      theme: z
        .string()
        .meta({ description: '\\"light\\", \\"dark\\" OR custom JSON.' })
        .exactOptional(),
      token: z
        .string()
        .meta({
          description: 'Token that you should use when you are using this widget on your website.',
        })
        .exactOptional(),
      url_change_mode: z
        .string()
        .meta({
          description:
            "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can do this by actually redirecting the user to the new page, or by simply changing the URL in the address bar via browser's History API. When NULL, we won't apply any URL changes.",
        })
        .exactOptional(),
      url_mode: z
        .string()
        .meta({
          description:
            "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can either change the path of the URL to prefix it with the locale code, or we can add a query parameter to the URL. We also use this mode to detect the locale for the current page when a user directly loads a page. When NULL, locale detection from URL will be disabled (even then, if the user has selected a locale manually, and followUser is enabled, we will still automatically translate the page in user's locale.",
        })
        .exactOptional(),
      use_cache: z
        .boolean()
        .meta({
          description:
            'Should we make use of local browser cache for your visitors? We will refresh the cache when Active JS detects new activity in your project.',
        })
        .exactOptional(),
      use_dummy_translations: z
        .boolean()
        .meta({
          description:
            'When enabled, we will translate your website with dummy content, rather than actually using MT/TM.',
        })
        .exactOptional(),
      variables: z
        .string()
        .meta({ description: 'Continuous project variable definitions' })
        .exactOptional(),
    }),
  )
  .output(UserGroupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

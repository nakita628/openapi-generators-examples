import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSentryAppsSentryAppIdOrSlug = os
  .route({
    method: 'GET',
    path: '/sentry-apps/{sentry_app_id_or_slug}/',
    tags: ['Integration'],
    summary: 'Retrieve a custom integration by ID or slug.',
    description: 'Retrieve a custom integration.',
  })
  .input(type({ sentry_app_id_or_slug: type('string') }))
  .output(
    type({
      allowedOrigins: type('string[]').describe('Allowed origins for CORS'),
      avatars: type(
        type({
          avatarType: type('string').describe('Avatar type: `default` or `upload`'),
          avatarUuid: type('string').describe(
            'Unique identifier of the uploaded avatar file, or an empty string if none is set',
          ),
          avatarUrl: type('string.url').describe('Absolute URL of the avatar image'),
          color: type('boolean').describe(
            'Whether this is the color logo (`true`) or the simple icon (`false`)',
          ),
          photoType: type('string').describe(
            'Kind of image: `logo` for the color logo or `icon` for the simple icon',
          ),
        }),
      )
        .array()
        .describe('Avatars of the custom integration'),
      events: type('string[]').describe(
        "Resources the integration's webhooks are subscribed to, such as issue",
      ),
      webhookEvents: type('string[]').describe(
        'Webhook events the integration is subscribed to, such as issue.resolved',
      ),
      featureData: type('string[]').describe(
        'Features the integration supports. Empty for internal integrations',
      ),
      isAlertable: type('boolean').describe('Whether the integration can be used in alert rules'),
      metadata: type('string').describe('Metadata of the integration'),
      name: type('string').describe('Name of the custom integration'),
      schema: type('string').describe(
        "UI components schema used to render the integration's UI elements",
      ),
      scopes: type('string[]').describe('Permission scopes for API access'),
      slug: type('string').describe('Slug of the custom integration'),
      status: type(
        "'unpublished' | 'published' | 'internal' | 'publish_request_inprogress' | 'deletion_in_progress'",
      ).describe('Status of the integration'),
      uuid: type('string.uuid').describe('UUID of the custom integration'),
      verifyInstall: type('boolean').describe(
        'Whether installations of the integration must be verified',
      ),
      webhookHeaders: type('string[]').describe(
        'Custom headers sent with every webhook request, as Header-Name: value pairs. Values are masked',
      ),
      'isDisabled?': type('boolean').describe('Whether the integration is disabled'),
      'author?': type('string | null').describe('Author of the integration'),
      'overview?': type('string | null').describe('Description of the integration'),
      'popularity?': type('number.integer | null').describe('Popularity score of the integration'),
      'redirectUrl?': type('string | null').describe('URL to redirect to after installation'),
      'webhookUrl?': type('string | null').describe('Webhook destination URL'),
      'clientSecret?': type('string | null').describe(
        'OAuth client secret. Only shown to authorized users within 5 minutes of creation, and masked otherwise',
      ),
      'datePublished?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'When the integration was published (ISO 8601). Only set for published integrations',
      ),
      'clientId?': type('string').describe(
        'OAuth client ID. Only included for members of the owner organization',
      ),
      'owner?': type({
        id: type('number.integer').describe('ID of the organization that owns the integration'),
        slug: type('string').describe('Slug of the organization that owns the integration'),
      }).describe(
        'Organization that owns the integration. Only included for members of the owner organization',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSentryAppsSentryAppIdOrSlug = os
  .route({
    method: 'PUT',
    path: '/sentry-apps/{sentry_app_id_or_slug}/',
    tags: ['Integration'],
    summary: 'Update an existing custom integration.',
    description: 'Update an existing custom integration.',
  })
  .input(
    type({
      sentry_app_id_or_slug: type('string'),
      name: type('string').describe('The name of the custom integration.'),
      scopes: type('string[] | null').describe(
        "The custom integration's permission scopes for API access.",
      ),
      'author?': type('string | null').describe("The custom integration's author."),
      'events?': type('string[] | null').describe(
        'Webhook events the custom integration is subscribed to.',
      ),
      'features?': type(
        type(
          type
            .enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, '', null)
            .describe(
              '* `0` - integrations-api\n* `1` - integrations-issue-link\n* `2` - integrations-stacktrace-link\n* `3` - integrations-event-hooks\n* `4` - integrations-project-management\n* `5` - integrations-incident-management\n* `6` - integrations-feature-flag\n* `7` - integrations-alert-rule\n* `8` - integrations-release-management\n* `9` - integrations-visualization\n* `11` - integrations-chat\n* `12` - integrations-session-replay',
            ),
        ).array(),
      )
        .or('null')
        .describe('The list of features that the custom integration supports.'),
      'schema?': type(type({ '[string]': 'unknown' }))
        .or('null')
        .describe(
          "The UI components schema, used to render the custom integration's configuration UI elements. See our [schema docs](https://docs.sentry.io/organization/integrations/integration-platform/ui-components/) for more information.",
        ),
      'webhookUrl?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
        ),
      )
        .or('null')
        .describe('The webhook destination URL.'),
      'redirectUrl?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      )
        .or('null')
        .describe('The post-installation redirect URL.'),
      'isInternal?': type('boolean').describe(
        'Whether or not the integration is internal only. False means the integration is public.',
      ),
      'isAlertable?': type('boolean').describe(
        'Marks whether or not the custom integration can be used in an alert rule.',
      ),
      'overview?': type('string | null').describe("The custom integration's description."),
      'verifyInstall?': type('boolean').describe(
        'Whether or not an installation of the custom integration should be verified.',
      ),
      'allowedOrigins?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .array()
        .describe('The list of allowed origins for CORS.'),
      'webhookHeaders?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .array()
        .describe(
          "Custom headers sent with every webhook request. Each entry is a single 'Header-Name: value' pair.",
        ),
    }),
  )
  .output(
    type({
      allowedOrigins: type('string[]').describe('Allowed origins for CORS'),
      avatars: type(
        type({
          avatarType: type('string').describe('Avatar type: `default` or `upload`'),
          avatarUuid: type('string').describe(
            'Unique identifier of the uploaded avatar file, or an empty string if none is set',
          ),
          avatarUrl: type('string.url').describe('Absolute URL of the avatar image'),
          color: type('boolean').describe(
            'Whether this is the color logo (`true`) or the simple icon (`false`)',
          ),
          photoType: type('string').describe(
            'Kind of image: `logo` for the color logo or `icon` for the simple icon',
          ),
        }),
      )
        .array()
        .describe('Avatars of the custom integration'),
      events: type('string[]').describe(
        "Resources the integration's webhooks are subscribed to, such as issue",
      ),
      webhookEvents: type('string[]').describe(
        'Webhook events the integration is subscribed to, such as issue.resolved',
      ),
      featureData: type('string[]').describe(
        'Features the integration supports. Empty for internal integrations',
      ),
      isAlertable: type('boolean').describe('Whether the integration can be used in alert rules'),
      metadata: type('string').describe('Metadata of the integration'),
      name: type('string').describe('Name of the custom integration'),
      schema: type('string').describe(
        "UI components schema used to render the integration's UI elements",
      ),
      scopes: type('string[]').describe('Permission scopes for API access'),
      slug: type('string').describe('Slug of the custom integration'),
      status: type(
        "'unpublished' | 'published' | 'internal' | 'publish_request_inprogress' | 'deletion_in_progress'",
      ).describe('Status of the integration'),
      uuid: type('string.uuid').describe('UUID of the custom integration'),
      verifyInstall: type('boolean').describe(
        'Whether installations of the integration must be verified',
      ),
      webhookHeaders: type('string[]').describe(
        'Custom headers sent with every webhook request, as Header-Name: value pairs. Values are masked',
      ),
      'isDisabled?': type('boolean').describe('Whether the integration is disabled'),
      'author?': type('string | null').describe('Author of the integration'),
      'overview?': type('string | null').describe('Description of the integration'),
      'popularity?': type('number.integer | null').describe('Popularity score of the integration'),
      'redirectUrl?': type('string | null').describe('URL to redirect to after installation'),
      'webhookUrl?': type('string | null').describe('Webhook destination URL'),
      'clientSecret?': type('string | null').describe(
        'OAuth client secret. Only shown to authorized users within 5 minutes of creation, and masked otherwise',
      ),
      'datePublished?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'When the integration was published (ISO 8601). Only set for published integrations',
      ),
      'clientId?': type('string').describe(
        'OAuth client ID. Only included for members of the owner organization',
      ),
      'owner?': type({
        id: type('number.integer').describe('ID of the organization that owns the integration'),
        slug: type('string').describe('Slug of the organization that owns the integration'),
      }).describe(
        'Organization that owns the integration. Only included for members of the owner organization',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSentryAppsSentryAppIdOrSlug = os
  .route({
    method: 'DELETE',
    path: '/sentry-apps/{sentry_app_id_or_slug}/',
    tags: ['Integration'],
    summary: 'Delete a custom integration.',
    description: 'Delete a custom integration.',
    successStatus: 204,
  })
  .input(type({ sentry_app_id_or_slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const sentryAppsRouter = t.router({
  getSentryAppsSentryAppIdOrSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sentry_app_id_or_slug: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowedOrigins: Schema.Array(Schema.String).annotate({
            description: 'Allowed origins for CORS',
          }),
          avatars: Schema.Array(
            Schema.Struct({
              avatarType: Schema.String.annotate({
                description: 'Avatar type: `default` or `upload`',
              }),
              avatarUuid: Schema.String.annotate({
                description:
                  'Unique identifier of the uploaded avatar file, or an empty string if none is set',
              }),
              avatarUrl: Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
              ).annotate({ description: 'Absolute URL of the avatar image' }),
              color: Schema.Boolean.annotate({
                description: 'Whether this is the color logo (`true`) or the simple icon (`false`)',
              }),
              photoType: Schema.String.annotate({
                description:
                  'Kind of image: `logo` for the color logo or `icon` for the simple icon',
              }),
            }),
          ).annotate({ description: 'Avatars of the custom integration' }),
          events: Schema.Array(Schema.String).annotate({
            description: "Resources the integration's webhooks are subscribed to, such as issue",
          }),
          webhookEvents: Schema.Array(Schema.String).annotate({
            description: 'Webhook events the integration is subscribed to, such as issue.resolved',
          }),
          featureData: Schema.Array(Schema.String).annotate({
            description: 'Features the integration supports. Empty for internal integrations',
          }),
          isAlertable: Schema.Boolean.annotate({
            description: 'Whether the integration can be used in alert rules',
          }),
          metadata: Schema.String.annotate({ description: 'Metadata of the integration' }),
          name: Schema.String.annotate({ description: 'Name of the custom integration' }),
          schema: Schema.String.annotate({
            description: "UI components schema used to render the integration's UI elements",
          }),
          scopes: Schema.Array(Schema.String).annotate({
            description: 'Permission scopes for API access',
          }),
          slug: Schema.String.annotate({ description: 'Slug of the custom integration' }),
          status: Schema.Literals([
            'unpublished',
            'published',
            'internal',
            'publish_request_inprogress',
            'deletion_in_progress',
          ]).annotate({ description: 'Status of the integration' }),
          uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'UUID of the custom integration',
          }),
          verifyInstall: Schema.Boolean.annotate({
            description: 'Whether installations of the integration must be verified',
          }),
          webhookHeaders: Schema.Array(Schema.String).annotate({
            description:
              'Custom headers sent with every webhook request, as Header-Name: value pairs. Values are masked',
          }),
          isDisabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the integration is disabled' }),
          ),
          author: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Author of the integration' }),
          ),
          overview: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Description of the integration',
            }),
          ),
          popularity: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Popularity score of the integration',
            }),
          ),
          redirectUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'URL to redirect to after installation',
            }),
          ),
          webhookUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Webhook destination URL' }),
          ),
          clientSecret: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'OAuth client secret. Only shown to authorized users within 5 minutes of creation, and masked otherwise',
            }),
          ),
          datePublished: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'When the integration was published (ISO 8601). Only set for published integrations',
            }),
          ),
          clientId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'OAuth client ID. Only included for members of the owner organization',
            }),
          ),
          owner: Schema.optionalKey(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()).annotate({
                description: 'ID of the organization that owns the integration',
              }),
              slug: Schema.String.annotate({
                description: 'Slug of the organization that owns the integration',
              }),
            }).annotate({
              description:
                'Organization that owns the integration. Only included for members of the owner organization',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSentryAppsSentryAppIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sentry_app_id_or_slug: Schema.String,
          name: Schema.String.annotate({ description: 'The name of the custom integration.' }),
          scopes: Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description: "The custom integration's permission scopes for API access.",
          }),
          author: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "The custom integration's author.",
            }),
          ),
          events: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Webhook events the custom integration is subscribed to.',
            }),
          ),
          features: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.NullOr(Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, ''])).annotate(
                  {
                    description:
                      '* `0` - integrations-api\n* `1` - integrations-issue-link\n* `2` - integrations-stacktrace-link\n* `3` - integrations-event-hooks\n* `4` - integrations-project-management\n* `5` - integrations-incident-management\n* `6` - integrations-feature-flag\n* `7` - integrations-alert-rule\n* `8` - integrations-release-management\n* `9` - integrations-visualization\n* `11` - integrations-chat\n* `12` - integrations-session-replay',
                  },
                ),
              ),
            ).annotate({
              description: 'The list of features that the custom integration supports.',
            }),
          ),
          schema: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
              description:
                "The UI components schema, used to render the custom integration's configuration UI elements. See our [schema docs](https://docs.sentry.io/organization/integrations/integration-platform/ui-components/) for more information.",
            }),
          ),
          webhookUrl: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
                Schema.makeFilter((input) => [...input].length <= 512, {
                  expected: 'a string of at most 512 characters',
                }),
              ),
            ).annotate({ description: 'The webhook destination URL.' }),
          ),
          redirectUrl: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
            ).annotate({ description: 'The post-installation redirect URL.' }),
          ),
          isInternal: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether or not the integration is internal only. False means the integration is public.',
          }),
          isAlertable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Marks whether or not the custom integration can be used in an alert rule.',
          }),
          overview: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "The custom integration's description.",
            }),
          ),
          verifyInstall: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether or not an installation of the custom integration should be verified.',
          }),
          allowedOrigins: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The list of allowed origins for CORS.' }),
          ),
          webhookHeaders: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({
              description:
                "Custom headers sent with every webhook request. Each entry is a single 'Header-Name: value' pair.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowedOrigins: Schema.Array(Schema.String).annotate({
            description: 'Allowed origins for CORS',
          }),
          avatars: Schema.Array(
            Schema.Struct({
              avatarType: Schema.String.annotate({
                description: 'Avatar type: `default` or `upload`',
              }),
              avatarUuid: Schema.String.annotate({
                description:
                  'Unique identifier of the uploaded avatar file, or an empty string if none is set',
              }),
              avatarUrl: Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
              ).annotate({ description: 'Absolute URL of the avatar image' }),
              color: Schema.Boolean.annotate({
                description: 'Whether this is the color logo (`true`) or the simple icon (`false`)',
              }),
              photoType: Schema.String.annotate({
                description:
                  'Kind of image: `logo` for the color logo or `icon` for the simple icon',
              }),
            }),
          ).annotate({ description: 'Avatars of the custom integration' }),
          events: Schema.Array(Schema.String).annotate({
            description: "Resources the integration's webhooks are subscribed to, such as issue",
          }),
          webhookEvents: Schema.Array(Schema.String).annotate({
            description: 'Webhook events the integration is subscribed to, such as issue.resolved',
          }),
          featureData: Schema.Array(Schema.String).annotate({
            description: 'Features the integration supports. Empty for internal integrations',
          }),
          isAlertable: Schema.Boolean.annotate({
            description: 'Whether the integration can be used in alert rules',
          }),
          metadata: Schema.String.annotate({ description: 'Metadata of the integration' }),
          name: Schema.String.annotate({ description: 'Name of the custom integration' }),
          schema: Schema.String.annotate({
            description: "UI components schema used to render the integration's UI elements",
          }),
          scopes: Schema.Array(Schema.String).annotate({
            description: 'Permission scopes for API access',
          }),
          slug: Schema.String.annotate({ description: 'Slug of the custom integration' }),
          status: Schema.Literals([
            'unpublished',
            'published',
            'internal',
            'publish_request_inprogress',
            'deletion_in_progress',
          ]).annotate({ description: 'Status of the integration' }),
          uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'UUID of the custom integration',
          }),
          verifyInstall: Schema.Boolean.annotate({
            description: 'Whether installations of the integration must be verified',
          }),
          webhookHeaders: Schema.Array(Schema.String).annotate({
            description:
              'Custom headers sent with every webhook request, as Header-Name: value pairs. Values are masked',
          }),
          isDisabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the integration is disabled' }),
          ),
          author: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Author of the integration' }),
          ),
          overview: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Description of the integration',
            }),
          ),
          popularity: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Popularity score of the integration',
            }),
          ),
          redirectUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'URL to redirect to after installation',
            }),
          ),
          webhookUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Webhook destination URL' }),
          ),
          clientSecret: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'OAuth client secret. Only shown to authorized users within 5 minutes of creation, and masked otherwise',
            }),
          ),
          datePublished: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'When the integration was published (ISO 8601). Only set for published integrations',
            }),
          ),
          clientId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'OAuth client ID. Only included for members of the owner organization',
            }),
          ),
          owner: Schema.optionalKey(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()).annotate({
                description: 'ID of the organization that owns the integration',
              }),
              slug: Schema.String.annotate({
                description: 'Slug of the organization that owns the integration',
              }),
            }).annotate({
              description:
                'Organization that owns the integration. Only included for members of the owner organization',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSentryAppsSentryAppIdOrSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sentry_app_id_or_slug: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

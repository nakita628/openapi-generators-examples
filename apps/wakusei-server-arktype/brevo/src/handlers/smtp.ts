import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetSmtpTemplateOverviewSchema } from '../components'

export const getSmtpBlockedContacts = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSmtpBlockedContactsEmail = os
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
  .input(type({ email: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmtpBlockedDomains = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmtpBlockedDomains = os
  .route({
    method: 'POST',
    path: '/smtp/blockedDomains',
    tags: ['Transactional emails'],
    summary: 'Add a new domain to the list of blocked domains',
    description: 'Blocks a new domain in order to avoid messages being sent to the same',
    successStatus: 201,
    successDescription: 'Domain is successfully blocked',
  })
  .input(type({ domain: type('string').describe('name of the domain to be blocked') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSmtpBlockedDomainsDomain = os
  .route({
    method: 'DELETE',
    path: '/smtp/blockedDomains/{domain}',
    tags: ['Transactional emails'],
    summary: 'Unblock an existing domain from the list of blocked domains',
    description: 'Unblocks an existing domain from the list of blocked domains',
    successStatus: 204,
    successDescription: 'Domain is successfully deleted from the list of blocked domains',
  })
  .input(type({ domain: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmtpDeleteHardbounces = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmtpEmail = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSmtpEmailIdentifier = os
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
  .input(type({ identifier: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmtpEmailStatusIdentifier = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmtpEmails = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmtpEmailsUuid = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSmtpLogIdentifier = os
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
    type({ identifier: type('string'), 'from_date?': type('string'), 'to_date?': type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmtpStatisticsAggregatedReport = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmtpStatisticsEvents = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmtpStatisticsReports = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmtpTemplatePreview = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmtpTemplates = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmtpTemplates = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmtpTemplatesTemplateId = os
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
  .output(GetSmtpTemplateOverviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSmtpTemplatesTemplateId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSmtpTemplatesTemplateId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmtpTemplatesTemplateIdSendTest = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
